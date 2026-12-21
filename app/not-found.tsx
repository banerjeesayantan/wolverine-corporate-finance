import Link from "next/link";

export default function NotFound() {
  return (
    <main className="route-state">
      <div className="route-state-card">
        <span className="route-state-mark" aria-hidden="true">W</span>
        <p className="route-state-eyebrow">404 · PAGE NOT FOUND</p>
        <h1>This page isn’t available</h1>
        <p>The address may be incorrect, or this workspace page may have moved.</p>
        <Link className="route-state-action" href="/">Return to Overview</Link>
      </div>
    </main>
  );
}
