"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MENU = [
  { href: "/", label: "홈" },
  { href: "/curriculum", label: "커리큘럼" },
  { href: "/exams", label: "시험평가" },
  { href: "/timeline", label: "연혁" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className="flex h-18 items-center justify-between border-b border-line bg-white px-12">
      <Link href="/" className="flex items-center gap-2.5 text-lg font-extrabold text-violet-900">
        <i className="block size-8 rounded-[10px] bg-linear-135 from-violet-500 to-violet-800" />
        David&apos;s Homeschool
      </Link>
      <div className="flex gap-2">
        {MENU.map(({ href, label }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`rounded-full px-4 py-2.5 text-[15px] font-semibold ${
                active ? "bg-violet-100 text-violet-800" : "text-muted hover:text-violet-800"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
