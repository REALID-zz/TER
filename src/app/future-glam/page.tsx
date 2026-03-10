import { SiteFrame } from "@/components/site-frame";

const notes = [
  "Luxury without noise",
  "Soft interfaces with expensive restraint",
  "Cyber visuals that feel faded instead of aggressive",
  "Beauty that looks calm, not optimized",
];

export default function FutureGlamPage() {
  return (
    <SiteFrame>
      <section className="grid-card rounded-[2rem] p-7 sm:p-10">
        <span className="section-label">Future Glam</span>
        <h1 className="headline mt-6 text-4xl font-semibold tracking-[-0.05em] text-zinc-900 sm:text-5xl">
          Cyber art with a low-energy pulse.
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-600">
          Future Glam is the visual language of FVFC. It mixes pale light, fashion attitude, soft
          systems, and a slightly tired digital elegance.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {notes.map((note) => (
            <article key={note} className="rounded-[1.5rem] border border-white/70 bg-white/50 p-5 text-zinc-700">
              {note}
            </article>
          ))}
        </div>
      </section>
    </SiteFrame>
  );
}
