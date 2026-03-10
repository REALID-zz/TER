import Link from "next/link";
import type { ReactNode } from "react";

import { navigation } from "@/lib/content";

type SiteFrameProps = {
  children: ReactNode;
};

export function SiteFrame({ children }: SiteFrameProps) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-10 pt-4 sm:px-6 lg:px-8">
      <header className="sticky top-4 z-20 mb-8 rounded-full border border-white/60 bg-white/60 px-4 py-3 shadow-[0_10px_40px_rgba(130,130,130,0.08)] backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-700">
            TER / FVFC
          </Link>
          <nav className="flex flex-wrap items-center gap-2 text-sm text-zinc-600">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 transition hover:bg-white hover:text-zinc-900"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="mt-12 border-t border-zinc-200/80 px-2 pt-6 text-sm text-zinc-500">
        Future Vanity Fair Club. A city for programmable souls with no need to pretend being busy.
      </footer>
    </div>
  );
}
