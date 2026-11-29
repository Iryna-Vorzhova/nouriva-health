"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { VLine } from "@/components/ui/grid-lines";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/site";
import { quizQuestions } from "./quiz-data";
import { QuizEmailStep } from "./quiz-email-step";
import {
  QuizAnswerOption,
  QuizCloseButton,
  QuizMailPreview,
  QuizPersonaVisual,
  QuizProgress,
} from "./quiz-parts";
import { QuizResultView } from "./quiz-result";
import { scoreQuiz, type QuizPersonaId } from "./scoring";

const TOTAL = quizQuestions.length;
/** Time the Selected state stays visible before the next screen. */
const ADVANCE_DELAY_MS = 350;

type Step = { kind: "question"; index: number } | { kind: "result" } | { kind: "email" };
/** Index of the chosen answer for each question (undefined = not answered). */
type Answers = (number | undefined)[];

/* ---------- Step <-> URL hash (so the browser Back button works) ---------- */

function stepToHash(step: Step) {
  if (step.kind === "question") return step.index === 0 ? "" : `#pytanie-${step.index + 1}`;
  return step.kind === "result" ? "#wynik" : "#email";
}

function hashToStep(hash: string): Step {
  if (hash === "#wynik") return { kind: "result" };
  if (hash === "#email") return { kind: "email" };
  const match = /^#pytanie-(\d+)$/.exec(hash);
  const n = match ? Number(match[1]) : 1;
  return { kind: "question", index: Math.min(Math.max(n, 1), TOTAL) - 1 };
}

const firstUnanswered = (answers: Answers) => {
  for (let i = 0; i < TOTAL; i++) if (answers[i] === undefined) return i;
  return -1;
};

/** A step is allowed only when all questions before it are answered. */
function allowedStep(step: Step, answers: Answers): Step {
  const open = firstUnanswered(answers);
  if (step.kind === "question") {
    return open !== -1 && step.index > open ? { kind: "question", index: open } : step;
  }
  return open === -1 ? step : { kind: "question", index: open };
}

const stepKey = (step: Step) => (step.kind === "question" ? `q${step.index}` : step.kind);

function personasOf(answers: Answers): QuizPersonaId[] {
  return answers.flatMap((answer, q) =>
    answer === undefined ? [] : [quizQuestions[q].answers[answer].persona],
  );
}

/**
 * The full-screen quiz (Figma Q1 2775:39646 … Result 2776:41843, E-mail 2776:42869).
 * One question per screen; choosing an answer moves on. State lives here; the step is
 * mirrored in the URL hash (#pytanie-2 … #wynik, #email), so browser Back works.
 */
export function QuizFlow() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const uid = useId();
  const headingId = `${uid}-heading`;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);

  const [step, setStep] = useState<Step>({ kind: "question", index: 0 });
  const [answers, setAnswers] = useState<Answers>([]);
  /** True while the Selected state is shown before moving on. */
  const [locked, setLocked] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);
  /** False until the first step change: no enter animation and no focus move on load. */
  const [navigated, setNavigated] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const answersRef = useRef(answers);
  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  /** Shows a step. `push` adds a history entry (forward moves). */
  const show = useCallback((next: Step, push: boolean) => {
    setStep(next);
    setNavigated(true);
    setConfirmClose(false);
    setAnnouncement(
      next.kind === "question"
        ? `Pytanie ${next.index + 1} z ${TOTAL}`
        : next.kind === "result"
          ? "Twój wynik"
          : "Wynik i przewodnik na e-mail",
    );
    if (push) {
      const url = `${window.location.pathname}${window.location.search}${stepToHash(next)}`;
      window.history.pushState({ quiz: true }, "", url);
    }
  }, []);

  // On load: the state is empty, so start at question 1 with a clean URL.
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    const onPopState = () => {
      const target = allowedStep(hashToStep(window.location.hash), answersRef.current);
      show(target, false);
      // Keep the URL in line with the step we really show.
      const hash = stepToHash(target);
      if (hash !== window.location.hash) {
        window.history.replaceState(window.history.state, "", window.location.pathname + hash);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [show]);

  // Each new screen: go to the top and move focus to its <h1>.
  const currentKey = stepKey(step);
  useEffect(() => {
    if (!navigated) return;
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [currentKey, navigated]);

  useEffect(() => {
    if (confirmClose) confirmRef.current?.focus();
  }, [confirmClose]);

  function choose(questionIndex: number, answerIndex: number) {
    if (locked) return;
    const next = [...answers];
    next[questionIndex] = answerIndex;
    setAnswers(next);
    answersRef.current = next;
    setLocked(true);
    window.setTimeout(() => {
      setLocked(false);
      show(
        questionIndex < TOTAL - 1
          ? { kind: "question", index: questionIndex + 1 }
          : { kind: "result" },
        true,
      );
    }, ADVANCE_DELAY_MS);
  }

  function goBack() {
    if (step.kind !== "question" || step.index === 0) return;
    // Our forward moves push history entries, so Back = the previous question.
    if (window.history.state?.quiz) window.history.back();
    else show({ kind: "question", index: step.index - 1 }, false);
  }

  function handleClose() {
    const hasAnswers = answers.some((a) => a !== undefined);
    // Ask only during the questions: on the result and e-mail screens the quiz is done.
    if (hasAnswers && step.kind === "question") setConfirmClose(true);
    else router.push(routes.quiz);
  }

  function cancelClose() {
    setConfirmClose(false);
    closeRef.current?.focus();
  }

  const score = scoreQuiz(personasOf(answers));
  const resultPersona = score?.winner ?? "na-rozdrozu";
  const question = step.kind === "question" ? quizQuestions[step.index] : null;

  const visualKey =
    step.kind === "question" ? `v-${question!.illustration}` : `v-${step.kind}-${resultPersona}`;

  const enter = navigated && !reduceMotion;
  const fadeIn = {
    initial: enter ? { opacity: 0, y: 12 } : false,
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3, ease: [0.65, 0, 0.35, 1] as const },
  };

  return (
    <div className="min-h-svh bg-bg-page lg:grid lg:grid-cols-[600fr_auto_839fr]">
      {/* Left visual panel (desktop only). Decoration. */}
      <div className="hidden overflow-hidden bg-bg-brand lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center lg:justify-center lg:self-start">
        <m.div key={visualKey} {...fadeIn} transition={{ duration: 0.4 }}>
          {step.kind === "email" ? (
            <QuizMailPreview />
          ) : (
            <QuizPersonaVisual
              persona={question ? question.illustration : resultPersona}
              showName={step.kind === "result"}
            />
          )}
        </m.div>
      </div>
      <VLine className="hidden lg:block" />

      {/* Right panel */}
      <div className="relative flex flex-col px-page pt-s pb-8 lg:min-h-svh lg:items-center lg:justify-center lg:px-m lg:py-section">
        <div className="flex w-full flex-col gap-gap-2xl lg:max-w-[560px] lg:gap-gap-3xl">
          {/* Top row: progress (questions) and the close button (top right of the panel on desktop). */}
          <div className={cn("flex items-start gap-m", !question && "justify-end lg:contents")}>
            {question && step.kind === "question" && (
              <QuizProgress step={step.index + 1} total={TOTAL} className="flex-1" />
            )}
            {/* Desktop: the 24px cross sits 40px from the top and 39px from the right. */}
            <QuizCloseButton
              ref={closeRef}
              onClick={handleClose}
              className="lg:absolute lg:top-[30px] lg:right-[29px] lg:m-0"
            />
          </div>

          {confirmClose && (
            <div
              role="group"
              aria-labelledby={`${uid}-confirm`}
              onKeyDown={(e) => {
                if (e.key === "Escape") cancelClose();
              }}
              className="flex flex-col gap-s rounded-l border border-border-default bg-bg-surface p-l"
            >
              {/* TODO: these texts are not in Figma. Ask the client to confirm them. */}
              <p id={`${uid}-confirm`} className="type-body text-text-primary">
                Zakończyć quiz? Twoje odpowiedzi nie zostaną zapisane.
              </p>
              <div className="flex flex-col gap-xs sm:flex-row">
                <Button
                  ref={confirmRef}
                  variant="primary"
                  size="md"
                  arrow={false}
                  onClick={() => router.push(routes.quiz)}
                >
                  Zakończ quiz
                </Button>
                <Button variant="secondary" size="md" arrow={false} onClick={cancelClose}>
                  Wróć do pytań
                </Button>
              </div>
            </div>
          )}

          <m.div key={currentKey} {...fadeIn}>
            {step.kind === "question" && question && (
              <QuestionScreen
                index={step.index}
                selected={answers[step.index]}
                locked={locked}
                headingRef={headingRef}
                headingId={headingId}
                onChoose={(answer) => choose(step.index, answer)}
                onBack={goBack}
              />
            )}
            {step.kind === "result" && (
              <QuizResultView
                persona={resultPersona}
                headingRef={headingRef}
                headingId={headingId}
                onEmail={() => show({ kind: "email" }, true)}
              />
            )}
            {step.kind === "email" && (
              <QuizEmailStep
                persona={resultPersona}
                headingRef={headingRef}
                headingId={headingId}
              />
            )}
          </m.div>
        </div>
      </div>

      {/* Step change for screen readers (focus also moves to the new <h1>). */}
      <p aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}

/* ---------- One question ---------- */

function QuestionScreen({
  index,
  selected,
  locked,
  headingRef,
  headingId,
  onChoose,
  onBack,
}: {
  index: number;
  selected: number | undefined;
  locked: boolean;
  headingRef: React.Ref<HTMLHeadingElement>;
  headingId: string;
  onChoose: (answer: number) => void;
  onBack: () => void;
}) {
  const question = quizQuestions[index];
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  /** Roving tabindex: the checked answer, or the first one. */
  const tabStop = selected ?? 0;

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const count = question.answers.length;
    const current = optionRefs.current.findIndex((el) => el === document.activeElement);
    if (current === -1) return;
    let next = -1;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (current + 1) % count;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (current - 1 + count) % count;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = count - 1;
    if (next === -1) return;
    event.preventDefault();
    // Arrows move the focus only; Enter or Space chooses (choosing moves to the next screen).
    optionRefs.current.forEach((el, i) => el?.setAttribute("tabindex", i === next ? "0" : "-1"));
    optionRefs.current[next]?.focus();
  }

  return (
    <div className="flex flex-col gap-gap-2xl lg:gap-gap-3xl">
      <div className="flex flex-col gap-xs lg:gap-s">
        <p className="type-h6 text-text-brand">{question.eyebrow}</p>
        <h1
          id={headingId}
          ref={headingRef}
          tabIndex={-1}
          className="type-h3 text-text-primary outline-none"
        >
          {question.title}
        </h1>
      </div>

      <div
        role="radiogroup"
        aria-labelledby={headingId}
        aria-describedby={`${headingId}-hint`}
        onKeyDown={onKeyDown}
        className="flex flex-col gap-xs"
      >
        <p id={`${headingId}-hint`} className="sr-only">
          Wybór odpowiedzi przenosi do następnego pytania.
        </p>
        {question.answers.map((answer, i) => (
          <QuizAnswerOption
            key={answer.label}
            ref={(el) => {
              optionRefs.current[i] = el;
            }}
            label={answer.label}
            selected={selected === i}
            tabIndex={i === tabStop ? 0 : -1}
            aria-disabled={locked || undefined}
            onClick={() => onChoose(i)}
          />
        ))}
      </div>

      {index > 0 && (
        <button
          type="button"
          onClick={onBack}
          className="self-start type-body-strong text-text-secondary transition-colors hover:text-text-brand"
        >
          ← Wstecz
        </button>
      )}
    </div>
  );
}
