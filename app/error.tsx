"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="route-state" role="alert">
      <div className="route-state-card">
        <span className="route-state-mark" aria-hidden="true">W</span>
        <p className="route-state-eyebrow">WORKSPACE INTERRUPTED</p>
        <h1>We couldn’t load this view</h1>
        <p>Your workspace is still safe. Try loading this page again.</p>
        <button className="route-state-action" type="button" onClick={() => reset()}>
          Try again
        </button>
        <Link className="route-state-link" href="/">Return to Overview</Link>
      </div>
    </main>
  );
}
