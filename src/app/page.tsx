import Link from "next/link";

const CARDS = [
  { href: "/curriculum", icon: "冊", title: "커리큘럼", desc: "학년·과목별로 사용한 교재를 책 표지와 함께 정리했어요.", more: "학년별 보기 →" },
  { href: "/exams", icon: "✓", title: "시험평가", desc: "한자 자격증, 영어 시험, 수학 시험 결과를 한눈에 확인해요.", more: "결과 보기 →" },
  { href: "/timeline", icon: "↗", title: "연혁", desc: "해마다 이룬 것들을 우상향 그래프 위에 표시했어요.", more: "연혁 보기 →" },
];

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden bg-linear-135 from-violet-700 to-violet-900 px-12 py-16 text-white">
        <div className="absolute -top-20 -right-20 size-90 rounded-full bg-violet-300/18" />
        <p className="text-[13px] font-bold tracking-[.08em] text-violet-300">HOMESCHOOL JOURNAL</p>
        <h1 className="my-2 text-[44px] font-extrabold tracking-[-.02em]">배움이 쌓여가는 기록</h1>
        <p className="text-lg text-violet-200">교과 과정, 시험, 취미와 경험까지 — 홈스쿨의 모든 순간을 모아둡니다.</p>
      </section>
      <div className="p-12">
        <h2 className="text-[22px] font-extrabold tracking-[-.01em]">둘러보기</h2>
        <div className="mt-6 grid grid-cols-3 gap-5">
          {CARDS.map((c) => (
            <Link key={c.href} href={c.href} className="rounded-2xl border border-line bg-white p-6 hover:border-violet-300">
              <div className="grid size-11 place-items-center rounded-xl bg-violet-100 text-lg font-extrabold text-violet-700">
                {c.icon}
              </div>
              <h3 className="mt-3 mb-1.5 text-lg font-extrabold">{c.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{c.desc}</p>
              <p className="mt-4 text-sm font-bold text-violet-600">{c.more}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
