export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-slate-100 to-slate-200 p-6">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-2xl backdrop-blur">
        <section className="rounded-2xl bg-gradient-to-r from-slate-100 via-white to-slate-100 p-6 text-center shadow-inner">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-zinc-500">Your smart productivity dashboard</p>
          <h1 className="text-5xl font-extrabold leading-tight text-black drop-shadow-[2px_2px_0_rgba(0,0,0,0.12)]">
            LifeOS
          </h1>
          <p className="mt-4 text-base text-zinc-700">Organize tasks, focus clearly, and build healthier routines.</p>
        </section>

        <section className="grid gap-3 sm:grid-cols-2">
          <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-md">
            <h2 className="text-lg font-semibold text-black drop-shadow-[1px_1px_0_rgba(0,0,0,0.12)]">Fast Tasks</h2>
            <p className="mt-1 text-sm text-zinc-600">Add, complete, and prioritize tasks in one clean place.</p>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-md">
            <h2 className="text-lg font-semibold text-black drop-shadow-[1px_1px_0_rgba(0,0,0,0.12)]">Daily Focus</h2>
            <p className="mt-1 text-sm text-zinc-600">Review your day at a glance and stay on track.</p>
          </article>
        </section>
      </div>
    </main>
  );
}