import type { PersonaId } from "@/components/sections/home/quiz-ticker";

/**
 * Quiz scoring (forms contract, Phase 6).
 * Each answer gives 1 point to one persona. The persona with the most points wins.
 * Tie: the tied persona that was chosen most recently wins — "most recently" is the
 * latest question (highest index) among the answers, which is also the order of answering.
 *
 * This file has no runtime imports, so Node can run it directly (type stripping):
 * `node .verification/quiz/scoring.test.mjs`.
 */

/** The 4 result personas. „A może ty?” is only a teaser card, never a result. */
export type QuizPersonaId = Exclude<PersonaId, "a-moze-ty">;

export const quizPersonaIds = [
  "weteranka-diet",
  "jedzenie-na-emocje",
  "na-wojnie-z-cialem",
  "na-rozdrozu",
] as const satisfies readonly QuizPersonaId[];

export type QuizScore = {
  winner: QuizPersonaId;
  points: Record<QuizPersonaId, number>;
};

/**
 * @param answers the persona of each chosen answer, in question order.
 * @returns the winner and the points, or null when there are no answers.
 */
export function scoreQuiz(answers: readonly QuizPersonaId[]): QuizScore | null {
  if (answers.length === 0) return null;

  const points: Record<QuizPersonaId, number> = {
    "weteranka-diet": 0,
    "jedzenie-na-emocje": 0,
    "na-wojnie-z-cialem": 0,
    "na-rozdrozu": 0,
  };
  /** Index of the latest answer for each persona (-1 = never chosen). */
  const latest: Record<QuizPersonaId, number> = {
    "weteranka-diet": -1,
    "jedzenie-na-emocje": -1,
    "na-wojnie-z-cialem": -1,
    "na-rozdrozu": -1,
  };

  answers.forEach((persona, index) => {
    points[persona] += 1;
    latest[persona] = index;
  });

  let winner: QuizPersonaId = answers[answers.length - 1];
  for (const persona of quizPersonaIds) {
    const more = points[persona] > points[winner];
    const tieButLater = points[persona] === points[winner] && latest[persona] > latest[winner];
    if (more || tieButLater) winner = persona;
  }
  return { winner, points };
}
