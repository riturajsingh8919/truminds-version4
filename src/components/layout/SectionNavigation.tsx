import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { shell } from "@/lib/site-styles";

type SectionNavigationProps = {
  label: string;
  links: readonly { href: string; label: string; anchor?: string }[];
  current?: string;
  layout?: "default" | "grid";
};

export function SectionNavigation({ label, links, current, layout = "default" }: SectionNavigationProps) {
  const grid = layout === "grid";
  return (
    <nav aria-label={label} data-section-navigation className="border-b border-[#d5e5e9] bg-white">
      <ul className={`${shell} gap-2 py-3 ${grid ? "grid grid-cols-2 md:grid-cols-4" : "flex overflow-x-auto lg:flex-wrap lg:overflow-visible"}`}>
        {links.map(link => {
          const active = current === link.href;
          return (
            <li key={link.href} className={grid ? "flex min-w-0" : "flex shrink-0 lg:flex-auto"}>
              <Link
                id={link.anchor}
                href={link.href}
                prefetch={false}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-12 w-full scroll-mt-5 items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-lg font-medium leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0068a5] motion-reduce:transition-none sm:gap-3 sm:px-3 ${grid ? "min-w-0" : "max-w-[min(17rem,calc(100vw-56px))] lg:max-w-none"} ${active ? "border-[#b9dfe3] bg-[#e7f5f6] text-[#005b70]" : `${grid ? "border-[#d5e5e9]" : "border-transparent hover:border-[#d5e5e9]"} text-[#173f55] hover:bg-[#f2f8f9] hover:text-[#0068a5]`}`}
              >
                <span className={grid ? "min-w-0 [overflow-wrap:anywhere]" : undefined}>{link.label}</span>
                {!active && <ArrowUpRight size={16} aria-hidden="true" className={`shrink-0 text-[#00818b]${grid ? " hidden sm:block" : ""}`} />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
