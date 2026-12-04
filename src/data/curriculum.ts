export const SUBJECTS = ["국어", "수학", "영어", "과학", "한자"] as const;
export type Subject = (typeof SUBJECTS)[number];

export type Book = {
  grade: 1 | 2 | 3 | 4 | 5 | 6;
  semester: 1 | 2;
  subject: Subject;
  title: string;
  author: string;
  publisher: string;
  cover: string; // 알라딘 표지 이미지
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
    title: "디딤돌 초등 수학 응용 5-1",
    author: "디딤돌 초등 편집부",
    publisher: "디딤돌",
    cover: "https://image.aladin.co.kr/product/40149/76/cover500/8926168263_1.jpg",
  },
  {
    grade: 5,
    semester: 1,
    subject: "수학",
    title: "원리셈 초등 4학년 4 - 소수의 덧셈과 뺄셈",
    author: "천종현",
    publisher: "천종현수학연구소",
    cover: "https://image.aladin.co.kr/product/31064/31/cover500/k032831525_1.jpg",
  },
  {
    grade: 5,
    semester: 1,
    subject: "수학",
    title: "점프 왕수학 최상위 5-1",
    author: "박명전",
    publisher: "에듀왕",
    cover: "https://image.aladin.co.kr/product/36943/80/cover500/8925927837_1.jpg",
  },
  {
    grade: 5,
    semester: 1,
    subject: "수학",
    title: "안쌤의 STEAM+ 창의사고력 수학 100제 초등 5학년",
    author: "안쌤 영재교육연구소",
    publisher: "시대에듀",
    cover: "https://image.aladin.co.kr/product/36222/75/cover500/k212038601_1.jpg",
  },
  {
    grade: 5,
    semester: 1,
    subject: "과학",
    title: "HIGH TOP 하이탑 초등 과학 6-1",
    author: "동아출판 편집부",
    publisher: "동아출판",
    cover: "https://image.aladin.co.kr/product/37336/89/cover500/8900486519_1.jpg",
  },
  {
    grade: 5,
    semester: 1,
    subject: "과학",
    title: "안쌤의 STEAM+ 창의사고력 과학 100제 초등 5학년",
    author: "안쌤 영재교육연구소",
    publisher: "시대에듀",
    cover: "https://image.aladin.co.kr/product/36209/16/cover500/k482038306_1.jpg",
  },
];
