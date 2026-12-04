import { test } from "node:test";
import assert from "node:assert/strict";
import { filterBooks, type Book } from "./curriculum.ts";

const b = (grade: Book["grade"], semester: Book["semester"], subject: Book["subject"], title: string): Book => ({
  grade, semester, subject, title, author: "", publisher: "", cover: "",
});
const books = [b(5, 1, "수학", "A"), b(5, 2, "수학", "B"), b(5, 1, "국어", "C"), b(4, 1, "수학", "D")];

test("학년·학기·과목으로 걸러 과목 순서대로 묶는다", () => {
  const all = filterBooks(books, { grade: 5, semester: "all", subject: "all" });
  assert.deepEqual(all.map(([s, l]) => [s, l.map((x) => x.title)]), [["국어", ["C"]], ["수학", ["A", "B"]]]);
  const sem1Math = filterBooks(books, { grade: 5, semester: 1, subject: "수학" });
  assert.deepEqual(sem1Math.map(([s, l]) => [s, l.map((x) => x.title)]), [["수학", ["A"]]]);
  assert.deepEqual(filterBooks(books, { grade: 6, semester: "all", subject: "all" }), []);
});
