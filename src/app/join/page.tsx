import { SiteFrame } from "@/components/site-frame";
import { joinModes } from "@/lib/content";

export default function JoinPage() {
  return (
    <SiteFrame>
      <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="grid-card rounded-[2rem] p-7 sm:p-10">
          <span className="section-label">Join FVFC</span>
          <h1 className="headline mt-6 text-4xl font-semibold tracking-[-0.05em] text-zinc-900 sm:text-5xl">
            Stay around for the next signal.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600">
            This is where future residents, collaborators, and early observers gather before the
            city fully opens.
          </p>
          <form className="mt-8 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Email for quiet updates"
              className="min-w-0 flex-1 rounded-full border border-zinc-300 bg-white/80 px-5 py-3 text-sm text-zinc-800 outline-none transition focus:border-zinc-500"
            />
            <button
              type="submit"
              className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-700"
            >
              Join quietly
            </button>
          </form>
        </div>
        <div className="grid-card rounded-[2rem] p-7 sm:p-8">
          <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">What you get</p>
          <div className="mt-5 space-y-3">
            {joinModes.map((mode) => (
              <div key={mode} className="rounded-[1.25rem] border border-white/70 bg-white/55 p-4 text-zinc-700">
                {mode}
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
