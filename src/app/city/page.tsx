import { SiteFrame } from "@/components/site-frame";
import { districts } from "@/lib/content";

export default function CityPage() {
  return (
    <SiteFrame>
      <section className="grid-card rounded-[2rem] p-7 sm:p-10">
        <span className="section-label">City Overview</span>
        <h1 className="headline mt-6 text-4xl font-semibold tracking-[-0.05em] text-zinc-900 sm:text-5xl">
          A city of programmable souls.
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-600">
          FVFC is an autonomous future city shaped by art, AI, fashion, and digital identity. It
          does not feel cold. It feels luminous, slow, and very aware of its own aesthetic.
        </p>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {districts.map((district) => (
          <article key={district.name} className="grid-card rounded-[1.75rem] p-6">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Zone</p>
            <h2 className="mt-3 text-2xl font-semibold text-zinc-900">{district.name}</h2>
            <p className="mt-3 text-base leading-7 text-zinc-600">{district.note}</p>
          </article>
        ))}
      </section>
    </SiteFrame>
  );
}
