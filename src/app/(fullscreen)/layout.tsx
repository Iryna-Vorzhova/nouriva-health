/**
 * Layout for full-screen flows (the quiz at /quiz/start): no nav, mail guide bar or footer.
 * The route group "(fullscreen)" does not change the URL.
 */
export default function FullscreenLayout({ children }: LayoutProps<"/">) {
  return (
    <main id="tresc" className="flex-1">
      {children}
    </main>
  );
}
