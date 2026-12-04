export const SUBJECTS = ["국어", "수학", "영어", "과학", "한자"] as const;
export type Subject = (typeof SUBJECTS)[number];

export type Book = {
  grade: 1 | 2 | 3 | 4 | 5 | 6;
  semester: 1 | 2;
  subject: Subject;
  title: string;
  author: string;
  publisher: string;
  cover: string; // public 기준 경로: /covers/<ISBN13>.jpg (scripts/add-cover.sh 로 추가)
};

export type Filter = {
  grade: Book["grade"];
  semester: Book["semester"] | "all";
  subject: Subject | "all";
};

/** 필터에 맞는 책을 과목 순서(SUBJECTS)대로 묶어 돌려준다. 책이 없는 과목은 빠진다. */
export function filterBooks(books: Book[], f: Filter): [Subject, Book[]][] {
  const hit = books.filter(
    (b) =>
      b.grade === f.grade &&
      (f.semester === "all" || b.semester === f.semester) &&
      (f.subject === "all" || b.subject === f.subject),
  );
  return SUBJECTS.map((s) => [s, hit.filter((b) => b.subject === s)] as [Subject, Book[]]).filter(
    ([, list]) => list.length > 0,
  );
}

// 정보 출처: 알라딘 상품 페이지 (2026-12 확인)
export const BOOKS: Book[] = [
  {
    grade: 5,
    semester: 1,
    subject: "수학",
    title: "디딤돌 초등 수학 기본+응용 5-1",
    author: "디딤돌 초등 편집부",
    publisher: "디딤돌",
    cover: "/covers/9788926168363.jpg",
  },
  {
    grade: 5,
    semester: 1,
    subject: "수학",
    title: "원리셈 초등 4학년 4 - 소수의 덧셈과 뺄셈",
    author: "천종현",
    publisher: "천종현수학연구소",
    cover: "/covers/9791160123364.jpg",
  },
  {
    grade: 5,
    semester: 1,
    subject: "수학",
    title: "점프 왕수학 최상위 5-1",
    author: "박명전",
    publisher: "에듀왕",
    cover: "/covers/9788925927831.jpg",
  },
  {
    grade: 5,
    semester: 1,
    subject: "수학",
    title: "안쌤의 STEAM+ 창의사고력 수학 100제 초등 5학년",
    author: "안쌤 영재교육연구소",
    publisher: "시대에듀",
    cover: "/covers/9791138391542.jpg",
  },
  {
    grade: 5,
    semester: 1,
    subject: "과학",
    title: "HIGH TOP 하이탑 초등 과학 6-1",
    author: "동아출판 편집부",
    publisher: "동아출판",
    cover: "/covers/9788900486513.jpg",
  },
  {
    grade: 5,
    semester: 1,
    subject: "과학",
    title: "안쌤의 STEAM+ 창의사고력 과학 100제 초등 5학년",
    author: "안쌤 영재교육연구소",
    publisher: "시대에듀",
    cover: "/covers/9791138391535.jpg",
  },
];
