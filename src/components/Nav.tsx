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
    <nav className="flex flex-col border-b border-line bg-white md:h-18 md:flex-row md:items-center md:justify-between md:px-12">
      <Link href="/" className="flex items-center gap-2.5 px-5 pt-3.5 pb-1.5 text-base font-extrabold text-violet-900 md:p-0 md:text-lg">
        <i className="block size-7 rounded-[10px] md:size-8 bg-linear-135 from-violet-500 to-violet-800" />
        David&apos;s Homeschool
      </Link>
      <div className="flex gap-1 px-3 pt-1 pb-2.5 md:gap-2 md:p-0">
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
