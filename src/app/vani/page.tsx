import { SiteFrame } from "@/components/site-frame";

const traits = [
  "Living IP with its own programmable persona",
  "A resident, not just an asset",
  "Able to evolve through story, style, and interaction",
];

export default function VaniPage() {
  return (
    <SiteFrame>
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid-card rounded-[2rem] p-7 sm:p-10">
          <span className="section-label">Vani System</span>
          <h1 className="headline mt-6 text-4xl font-semibold tracking-[-0.05em] text-zinc-900 sm:text-5xl">
            Living IPs with their own emotional code.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600">
            Vani are the visual identity of FVFC and the residents that make the city feel alive.
            They are not just characters. They are programmable personas that can change over time.
          </p>
        </div>
        <div className="grid-card rounded-[2rem] p-7 sm:p-8">
          <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">Core traits</p>
          <div className="mt-5 space-y-3">
            {traits.map((trait) => (
              <div key={trait} className="rounded-[1.25rem] border border-white/70 bg-white/55 p-4 text-zinc-700">
                {trait}
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
