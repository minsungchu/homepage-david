import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { BOOKS, SUBJECTS, filterBooks, type Book, type Filter } from "@/data/curriculum";

const GRADES = [1, 2, 3, 4, 5, 6] as const;
const SEMESTERS = [
  { value: "all", label: "전체" },
  { value: 1, label: "1학기" },
  { value: 2, label: "2학기" },
] as const;

export default function CurriculumPage({ searchParams }: PageProps<"/curriculum">) {
  return (
    <main className="p-12">
      <p className="text-[13px] font-bold tracking-[.08em] text-violet-600">CURRICULUM</p>
      <h1 className="my-2 text-4xl font-extrabold tracking-[-.02em]">교과 과정 커리큘럼</h1>
      <p className="text-muted">학년과 학기를 고르면 과목별로 사용한 교재가 표시됩니다.</p>
      <Suspense>
        <Shelf searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

function parse(sp: Record<string, string | string[] | undefined>): Filter {
  const grade = GRADES.find((g) => String(g) === sp.grade) ?? (Math.max(...BOOKS.map((b) => b.grade)) as Book["grade"]);
  const semester = sp.semester === "1" ? 1 : sp.semester === "2" ? 2 : "all";
  const subject = SUBJECTS.find((s) => s === sp.subject) ?? "all";
  return { grade, semester, subject };
}

async function Shelf({ searchParams }: { searchParams: PageProps<"/curriculum">["searchParams"] }) {
  const f = parse(await searchParams);
  const href = (patch: Partial<Filter>) => {
    const next = { ...f, ...patch };
    const q = new URLSearchParams({ grade: String(next.grade) });
    if (next.semester !== "all") q.set("semester", String(next.semester));
    if (next.subject !== "all") q.set("subject", next.subject);
    return `/curriculum?${q}`;
  };
  const groups = filterBooks(BOOKS, f);

  return (
    <>
      <div className="mt-7 flex items-center gap-3">
        <div className="flex gap-1.5 rounded-[14px] bg-violet-100 p-1.5">
          {GRADES.map((g) => (
            <Seg key={g} href={href({ grade: g })} on={f.grade === g} tone="bg-violet-600">
              {g}학년
            </Seg>
          ))}
        </div>
        <div className="flex gap-1.5 rounded-[14px] border border-violet-200 bg-white p-1.5">
          {SEMESTERS.map((s) => (
            <Seg key={s.value} href={href({ semester: s.value })} on={f.semester === s.value} tone="bg-violet-800">
              {s.label}
            </Seg>
          ))}
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        {(["all", ...SUBJECTS] as const).map((s) => (
          <Link
            key={s}
            href={href({ subject: s })}
            scroll={false}
            className={`rounded-full border px-3.5 py-2 text-sm font-semibold ${
              f.subject === s ? "border-violet-400 bg-violet-50 text-violet-700" : "border-line bg-white text-muted"
            }`}
          >
            {s === "all" ? "전체" : s}
          </Link>
        ))}
      </div>

      {groups.length === 0 && (
        <p className="mt-10 rounded-2xl border border-dashed border-violet-200 bg-white p-10 text-center text-muted">
          아직 등록된 교재가 없어요.
        </p>
      )}
      {groups.map(([subject, books]) => (
        <section key={subject} className="mt-10">
          <div className="flex items-baseline gap-3 border-b-2 border-violet-100 pb-3">
            <h2 className="text-[22px] font-extrabold tracking-[-.01em]">{subject}</h2>
            <small className="text-sm text-muted">{books.length}권</small>
          </div>
          <div className="mt-5 grid grid-cols-6 gap-5">
            {books.map((b) => (
              <article key={b.title}>
                <Image
                  src={b.cover}
                  alt={`${b.title} 표지`}
                  width={500}
                  height={700}
                  sizes="180px"
                  className="aspect-[3/4] w-full rounded-[8px_12px_12px_8px] bg-violet-50 object-cover shadow-[0_6px_16px_rgba(76,29,149,.18)]"
                />
                <h3 className="mt-3 text-[15px] font-bold">{b.title}</h3>
                <p className="mt-1 text-[13px] text-muted">
                  {b.author} · {b.publisher}
                </p>
              </article>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

function Seg({ href, on, tone, children }: { href: string; on: boolean; tone: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={on ? "true" : undefined}
      className={`rounded-[10px] px-[18px] py-2.5 text-[15px] font-bold ${
        on ? `${tone} text-white shadow-[0_2px_8px_rgba(124,58,237,.35)]` : "text-violet-800"
      }`}
    >
      {children}
    </Link>
  );
}
