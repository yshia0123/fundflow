export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-4 p-8">
      <h1 className="text-3xl font-semibold tracking-tight">FundFlow</h1>
      <p className="text-neutral-600">
        Fund tracking and liquidation auditing for student organization treasurers and auditors.
      </p>
      <p className="text-sm text-neutral-500">
        See <code>docs/requirements.md</code> for scope.
      </p>
    </main>
  );
}
