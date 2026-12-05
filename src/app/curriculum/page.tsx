import { Suspense } from "react";
import { Shelf } from "./Shelf";

export default function CurriculumPage() {
  return (
    <main className="px-5 pt-7 pb-10 md:p-12">
      <p className="text-[13px] font-bold tracking-[.08em] text-violet-600">CURRICULUM</p>
      <h1 className="my-2 text-[26px] md:text-4xl font-extrabold tracking-[-.02em]">교과 과정 커리큘럼</h1>
      <p className="text-sm text-muted md:text-base">학년과 학기를 고르면 과목별로 사용한 교재가 표시됩니다.</p>
      <Suspense>
        <Shelf />
      </Suspense>
    </main>
  );
}
