export function Placeholder({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <main className="p-12">
      <p className="text-[13px] font-bold tracking-[.08em] text-violet-600">{eyebrow}</p>
      <h1 className="my-2 text-4xl font-extrabold tracking-[-.02em]">{title}</h1>
      <p className="mt-10 rounded-2xl border border-dashed border-violet-200 bg-white p-10 text-center text-muted">
        준비 중이에요.
      </p>
    </main>
  );
}
