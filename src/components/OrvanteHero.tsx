'use client';

import { useEffect, useRef } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { gsap, onReady, prefersReduced, scrollToTarget } from '@/lib/gsap';
import { TLink } from './PageTransition';
import Magnetic from './Magnetic';
import Words from './Words';
import Clock from './Clock';

/** Light editorial hero (Orvante-style): giant wordmark, centred portrait video card, floating stat cards. */
export default function OrvanteHero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    video.current?.play().catch(() => {});
    if (prefersReduced()) { video.current?.pause(); gsap.set('.o-fade', { opacity: 1 }); return; }
    const ctx = gsap.context(() => {
      gsap.set('.o-fade', { opacity: 0, y: 28 });
      gsap.set('.o-card', { clipPath: 'inset(100% 0 0 0)' });
      const off = onReady(() => {
        gsap.to('.o-card', { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'expo.inOut' });
        gsap.fromTo('.o-vid', { scale: 1.4 }, { scale: 1, duration: 2, ease: 'expo.out' });
        gsap.to('.o-fade', { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, delay: 0.8 });
      });
      gsap.to('.o-card', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
      return () => off();
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-[#e7e7e4] text-ink" aria-label="Introduction">
      <div className="pad relative flex min-h-[100svh] flex-col pb-8 pt-28 md:pt-32">
        {/* top meta row */}
        <div className="o-fade flex items-start justify-between gap-6 font-mono text-[0.68rem] uppercase tracking-[0.14em]">
          <p className="max-w-[11rem] leading-relaxed text-ink/60">Singapore<br />Global technology holding group</p>
          <div className="flex items-center gap-5">
            <p className="hidden text-right leading-relaxed text-ink/60 sm:block">SGT<br /><span className="text-ink"><Clock tz="Asia/Singapore" /></span></p>
            <Magnetic><TLink href="/contact" className="btn-pill bg-ink !px-5 !py-3 text-paper hover:bg-accent hover:text-ink">Contact us <ArrowUpRight size={14} /></TLink></Magnetic>
          </div>
        </div>

        {/* giant wordmark + video card */}
        <div className="relative my-6 flex flex-1 flex-col justify-center md:my-0">
          <h1 className="o-title pointer-events-none relative z-20 select-none text-white mix-blend-exclusion text-[clamp(4.2rem,15.5vw,20rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.07em]">
            <Words mode="load" as="span" className="block" text="Hunt" />
            <Words mode="load" as="span" className="block text-right" delay={0.15} text="Global" />
          </h1>

          <div className="o-card absolute left-1/2 top-1/2 z-10 aspect-[3/4] w-[min(24vw,24rem,50svh)] min-w-[9.5rem] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.4rem] bg-ink shadow-[0_40px_90px_-30px_rgba(0,0,0,0.55)]">
            <video ref={video} className="o-vid h-full w-full object-cover" src="/vid/hero-sunrise.mp4" poster="/img/aerial-singapore.jpg" autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-black/70 to-transparent p-4 font-mono md:block text-[0.62rem] uppercase tracking-[0.14em] text-paper">A Singapore institution.<br />Built for the world.</div>
          </div>

          <div className="o-fade pointer-events-none absolute right-0 top-[8%] hidden max-w-[12rem] text-right md:block">
            <p className="font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.14em] text-ink/60">Building companies for an autonomous world</p>
          </div>
        </div>

        {/* bottom row */}
        <div className="relative z-20 grid items-end gap-6 md:grid-cols-12">
          <div className="o-fade md:col-span-4">
            <p className="max-w-xs text-sm leading-relaxed text-ink/70">We invest our own capital, operate from within, and hold proprietary IP designed to compound.</p>
            <Magnetic className="mt-5"><button type="button" data-cursor="Scroll" onClick={() => scrollToTarget('#work')} className="btn-pill btn-ghost !border-ink/30 !text-ink hover:!bg-ink hover:!text-paper">Explore work <ArrowDownRight size={15} /></button></Magnetic>
          </div>
          <div className="o-fade hidden justify-center md:col-span-4 md:flex">
            <span className="flex items-center gap-3 font-mono text-[0.64rem] uppercase tracking-[0.3em] text-ink/60">Scroll down <span className="inline-block h-2 w-2 rounded-full bg-ink" style={{ animation: 'scroll-line 2.2s ease-in-out infinite alternate' }} /></span>
          </div>
          <div className="o-fade flex gap-3 md:col-span-4 md:justify-end">
            <div className="w-32 rounded-2xl bg-ink p-4 text-paper md:w-36"><p className="text-4xl font-bold tracking-tight">120+</p><p className="mt-2 font-mono text-[0.6rem] uppercase leading-snug tracking-[0.12em] text-paper/60">Team worldwide</p></div>
            <div className="w-32 rounded-2xl bg-paper p-4 shadow-sm md:w-36"><p className="text-4xl font-bold tracking-tight">5</p><p className="mt-2 font-mono text-[0.6rem] uppercase leading-snug tracking-[0.12em] text-ink/55">Portfolio companies</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
