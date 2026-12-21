export default function Loading() {
  return (
    <main className="route-state" aria-busy="true" aria-live="polite">
      <div className="route-state-card">
        <span className="route-state-mark" aria-hidden="true">W</span>
        <div className="route-state-spinner" aria-hidden="true" />
        <h1>Loading your workspace</h1>
        <p>Preparing your finance workspace…</p>
        <div className="route-skeleton" aria-hidden="true">
          <i /><i /><i />
        </div>
      </div>
    </main>
  );
}
