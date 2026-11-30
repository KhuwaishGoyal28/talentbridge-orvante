import Image from 'next/image';
import Words from './Words';
import Fade from './Fade';
import Counter from './Counter';
import { BADGES } from '@/lib/content';

/** Dark statement band followed by a bento of light rounded cards (Orvante-style "Trusted by…" block). */
export default function TrustBento() {
  return (
    <section className="relative bg-ink py-24 md:py-40" aria-labelledby="trust-h">
      <div className="pad">
        <div className="mb-20 flex items-center justify-between font-mono text-[0.66rem] uppercase tracking-[0.2em] text-mute md:mb-32">
          <span>Singapore</span><span>Scroll down</span><span>Governed globally</span>
        </div>
        <h2 id="trust-h" className="mx-auto max-w-4xl text-center text-[clamp(1.7rem,4.2vw,3.6rem)] font-medium leading-[1.15] tracking-[-0.03em]">
          <Words mode="scrub" text="We believe the strongest companies are built with permanent capital, not just ambition. Our own capital. Our own teams. Our own *IP* — governed from Singapore." />
        </h2>
        <p className="mx-auto mt-10 max-w-md text-center text-sm leading-relaxed text-mute">
          Operating within the MAS framework and registered with ACRA, we build every platform for institutional scrutiny from day one.
        </p>
      </div>

      <Fade stagger className="pad mt-24 grid gap-3 md:mt-40 md:grid-cols-12">
        <div className="rounded-3xl border border-white/10 bg-char p-7 md:col-span-5 md:row-span-2 md:p-10">
          <p className="eyebrow mb-6 text-accent">Institutional by design</p>
          <p className="text-[clamp(2rem,3.6vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.035em]">Trusted by boards, regulators and enterprise partners.</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {BADGES.map((b) => <li key={b} className="rounded-full border border-white/20 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-paper/80">{b}</li>)}
          </ul>
        </div>
        <div className="flex min-h-[15rem] flex-col justify-between rounded-3xl bg-paper p-7 text-ink md:col-span-4">
          <p className="text-[clamp(4rem,8vw,7rem)] font-bold leading-none tracking-[-0.06em]"><Counter to={120} suffix="+" /></p>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink/60">Team worldwide<br />Operating inside every venture</p>
        </div>
        <div className="relative min-h-[15rem] overflow-hidden rounded-3xl md:col-span-3 md:row-span-2">
          <Image src="/img/sg-night.jpg" alt="Singapore at night" fill sizes="(min-width:768px) 25vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <p className="absolute bottom-5 left-5 font-mono text-[0.68rem] uppercase tracking-[0.14em]">Group HQ · Singapore</p>
        </div>
        <div className="flex min-h-[12rem] flex-col justify-between rounded-3xl bg-accent p-7 text-ink md:col-span-2">
          <p className="text-6xl font-bold leading-none tracking-[-0.05em]"><Counter to={39} suffix="+" /></p>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em]">Patents filed</p>
        </div>
        <div className="flex min-h-[12rem] flex-col justify-between rounded-3xl border border-white/10 bg-char p-7 md:col-span-2">
          <p className="text-6xl font-bold leading-none tracking-[-0.05em]"><Counter to={4} /></p>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-mute">Operating regions</p>
        </div>
      </Fade>
    </section>
  );
}
