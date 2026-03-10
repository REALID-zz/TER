import Link from "next/link";

import { PixelMascot } from "@/components/pixel-mascot";
import { SiteFrame } from "@/components/site-frame";
import { districts, pillars } from "@/lib/content";

export default function HomePage() {
  return (
    <SiteFrame>
      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid-card rounded-[2rem] p-7 sm:p-10">
          <span className="section-label">Soft Cyber Future</span>
          <h1 className="headline mt-6 max-w-3xl text-5xl font-semibold tracking-[-0.05em] text-zinc-900 sm:text-6xl">
            A future city with excellent taste and very little urgency.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
            FVFC is a world for programmable souls, living IPs, and digital residents who prefer
            soft light over loud ambition. The city is alive. Nobody is trying too hard.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/city"
              className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-700"
            >
              Enter the city
            </Link>
            <Link
              href="/join"
              className="rounded-full border border-zinc-300 bg-white/70 px-5 py-3 text-sm font-medium text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-900"
            >
              Join quietly
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {pillars.map((item) => (
              <article key={item.title} className="rounded-[1.5rem] border border-white/70 bg-white/50 p-5">
                <h2 className="text-base font-semibold text-zinc-900">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-zinc-600">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
        <PixelMascot />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid-card rounded-[2rem] p-7 sm:p-8">
          <span className="section-label">Moodboard</span>
          <p className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-zinc-900">
            Not dystopian. Not utopian. Just beautifully unbothered.
          </p>
          <p className="mt-5 text-base leading-7 text-zinc-600">
            Think pale surfaces, pixel residents, floating interfaces, deadpan copy, and expensive
            silence. This is a future city that already survived the hype cycle.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {districts.map((district) => (
            <article key={district.name} className="grid-card rounded-[1.75rem] p-6">
              <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">District</p>
              <h3 className="mt-3 text-xl font-semibold text-zinc-900">{district.name}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">{district.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid-card mt-8 rounded-[2rem] p-7 sm:p-10">
        <span className="section-label">Manifesto</span>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          <p className="text-lg leading-8 text-zinc-700">
            Future City is not built around pressure. It is built around presence.
          </p>
          <p className="text-lg leading-8 text-zinc-700">
            Vani do not perform humanity. They evolve into their own soft, programmable selves.
          </p>
          <p className="text-lg leading-8 text-zinc-700">
            Glam here does not scream. It glows, fades, and stays weirdly memorable.
          </p>
        </div>
      </section>
    </SiteFrame>
  );
}
