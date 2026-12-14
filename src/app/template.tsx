import { ViewTransition } from "react";

// Re-mounts on every navigation. With experimental.viewTransition on, React wraps the swap in a
// browser View Transition: the old page fades out and the new one fades in (see globals.css).
// The navbar, announcement bar and footer live in the layout, outside this boundary, so they stay put.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="vt-page-in" exit="vt-page-out" default="none">
      <div data-page>{children}</div>
    </ViewTransition>
  );
}
