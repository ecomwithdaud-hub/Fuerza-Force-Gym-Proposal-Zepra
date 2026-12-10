"use client";

import Image from "next/image";
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { content } from "@/data/content";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55, ease: "easeOut" as const },
};

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
    <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L.08 24l6.29-1.65a11.9 11.9 0 0 0 5.69 1.45h.01C18.63 23.8 24 18.46 24 11.9c0-3.18-1.24-6.17-3.48-8.42Zm-8.46 18.02h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.38a9.83 9.83 0 0 1-1.51-5.28c0-5.43 4.42-9.85 9.86-9.85a9.8 9.8 0 0 1 6.97 2.89 9.79 9.79 0 0 1 2.88 6.98c0 5.44-4.42 9.89-9.82 9.89Zm5.4-7.4c-.29-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.29-.77.96-.94 1.16-.17.2-.35.22-.64.07-.29-.15-1.23-.45-2.34-1.45a8.7 8.7 0 0 1-1.61-2c-.17-.29-.02-.45.13-.6.13-.13.29-.35.44-.52.15-.18.2-.3.29-.49.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.29-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.07.15.2 2.09 3.19 5.06 4.48.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.56-.35Z"/>
  </svg>
);

function SectionHeading({ eyebrow, title, light = false }: { eyebrow: string; title: string; light?: boolean }) {
  return (
    <motion.div {...reveal} className="mb-10 md:mb-14">
      <p className={`mb-3 text-xs font-bold uppercase tracking-[0.22em] ${light ? "text-sand" : "text-blood"}`}>{eyebrow}</p>
      <h2 className={`max-w-4xl font-poppins text-3xl font-bold leading-tight md:text-5xl ${light ? "text-white" : "text-maroon"}`}>{title}</h2>
    </motion.div>
  );
}

export default function Home() {
  const wa = "https://wa.me/923204154156";
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const heroParallax = useTransform(scrollYProgress, [0, 0.22], [0, 72]);
  const repeatedCapabilities = [...content.whoWeAre.capabilities, ...content.whoWeAre.capabilities];

  return (
    <MotionConfig reducedMotion="user">
      <>
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-blood"
            style={{ scaleX: scrollProgress }}
          />
        )}
        <main className="overflow-hidden pb-24 md:pb-0">
      <section className="grain relative bg-charcoal text-white">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-32 h-[440px] w-[440px] rounded-full bg-blood/15 blur-[120px]"
          style={{ y: reduceMotion ? 0 : heroParallax }}
          animate={reduceMotion ? undefined : { x: [0, -26, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 left-[-10rem] h-[380px] w-[380px] rounded-full bg-[#314b58]/30 blur-[110px]"
          animate={reduceMotion ? undefined : { x: [0, 34, 0], y: [0, -20, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="mx-auto max-w-[1180px] px-5 pb-16 pt-5 sm:pt-6 md:px-8 md:pb-24 md:pt-8">
          <nav className="flex items-center justify-between" aria-label="Main navigation">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white px-3 py-2 shadow-lg">
              <Image src="/zepra-logo.png" alt="Zepra Tech" width={118} height={58} priority className="h-11 w-auto" />
              <span className="h-8 w-px bg-charcoal/15" />
              <Image src="/fuerza-logo.png" alt="Fuerza Force Gym" width={58} height={58} className="h-11 w-11 object-contain" />
            </div>
            <a href={wa} className="hidden rounded-full border border-white/20 px-5 py-3 text-sm font-semibold transition hover:border-blood hover:bg-blood md:inline-flex">
              Book a Meeting
            </a>
          </nav>

          <div className="grid items-center gap-12 pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:pt-20">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-sand">{content.hero.eyebrow}</p>
              <h1 className="font-poppins text-[clamp(2.35rem,10vw,3rem)] font-bold leading-[1.04] md:text-6xl lg:text-[4.25rem]">
                {content.hero.title}<br />
                <span className="text-blood">{content.hero.titleAccent}</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-white/70 md:text-lg">{content.hero.sub}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={content.hero.demoUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-md bg-white px-5 py-4 text-sm font-bold text-charcoal transition hover:bg-sand sm:px-6">
                  See the Demo Website
                </a>
                <a href={wa} target="_blank" rel="noreferrer" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md bg-blood px-5 py-4 text-sm font-bold text-white transition hover:bg-[#b91827] sm:px-6">
                  <WhatsAppIcon /> Book a 15-min Call
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.12 }} className="relative mx-auto w-[calc(100%-1rem)] max-w-[650px]">
              <div className="absolute -inset-12 rounded-full bg-blood/10 blur-3xl" />
              <div className="relative rounded-[16px] border border-white/15 bg-[#11191d] p-2 shadow-2xl shadow-black/40 md:rounded-[20px] md:p-3">
                <div className="flex h-7 items-center gap-1.5 px-2">
                  <span className="h-2 w-2 rounded-full bg-white/25" /><span className="h-2 w-2 rounded-full bg-white/25" /><span className="h-2 w-2 rounded-full bg-white/25" />
                </div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#720b16]">
                  <Image src="/gym/training-floor.jpg" alt="" fill sizes="(max-width: 1024px) 90vw, 650px" priority className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#100c0d]/85 via-[#100c0d]/45 to-[#100c0d]/10" />
                  <div className="absolute left-5 top-5 flex h-9 items-center rounded-md bg-white/95 px-3 md:left-8 md:top-7">
                    <Image src="/fuerza-logo.png" alt="Fuerza" width={30} height={30} className="h-7 w-7 object-contain" />
                    <span className="ml-2 font-poppins text-[11px] font-bold text-charcoal">FUERZA FORCE</span>
                  </div>
                  <div className="absolute bottom-6 left-5 max-w-[260px] md:bottom-10 md:left-8">
                    <p className="font-poppins text-xl font-bold leading-tight md:text-3xl">FORGE YOUR<br />STRONGEST SELF.</p>
                    <div className="mt-4 h-8 w-28 rounded bg-blood md:w-36" />
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-7 right-1 w-[29%] rounded-[15px] border-[4px] border-[#0d1316] bg-[#4d0b12] p-1 shadow-2xl sm:-bottom-10 sm:right-3 sm:rounded-[18px] sm:border-[5px] sm:p-1.5 md:-right-5 md:-bottom-12">
                <div className="mx-auto mb-1 h-1 w-10 rounded-full bg-white/20" />
                <div className="relative aspect-[9/16] overflow-hidden rounded-[10px] bg-warm">
                  <Image src="/gym/strength.jpg" alt="" fill sizes="(max-width: 1024px) 28vw, 190px" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171c1f]/95 via-[#171c1f]/15 to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-3 sm:right-3">
                    <div className="mb-2 h-1.5 w-10 rounded-full bg-white/70 sm:w-16 sm:h-2" />
                    <div className="h-5 rounded bg-blood sm:h-8" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.55fr_1.45fr]">
            <motion.div {...reveal}>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-blood">Who we are</p>
              <h2 className="font-poppins text-3xl font-bold text-maroon md:text-5xl">
                <a href={content.whoWeAre.url} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 transition hover:text-blood">
                  Zepra Tech
                  <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                    <path d="M5 15 15 5M6 5h9v9" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                  </svg>
                </a>
              </h2>
              <p className="mt-5 max-w-md leading-7 text-muted">{content.whoWeAre.intro}</p>
              <a href={content.whoWeAre.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blood underline decoration-blood/30 underline-offset-4 transition hover:decoration-blood">
                {content.whoWeAre.linkLabel}<span aria-hidden="true">↗</span>
              </a>
            </motion.div>
            <div className="grid gap-px overflow-hidden rounded-xl border border-charcoal/10 bg-charcoal/10 sm:grid-cols-3">
              {content.trust.map((item, i) => (
                <motion.div {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} key={`${item}-${i}`} className="bg-white p-6 md:p-8">
                  <span className="mb-8 flex h-9 w-9 items-center justify-center rounded-full bg-maroon font-poppins text-sm font-bold text-white">0{i + 1}</span>
                  <p className="font-poppins text-base font-semibold leading-6 text-charcoal">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="mt-12 overflow-hidden border-y border-charcoal/10 py-5" aria-label="Zepra Tech capabilities">
            {reduceMotion ? (
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 md:gap-x-8" role="list">
                {content.whoWeAre.capabilities.map((service) => (
                  <span key={service} role="listitem" className="font-poppins text-lg font-semibold text-charcoal/75 drop-shadow-[0_4px_8px_rgba(94,11,15,0.14)] md:text-2xl">{service}</span>
                ))}
              </div>
            ) : (
              <motion.div
                className="flex w-max items-center gap-7 md:gap-10"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                role="list"
              >
                {repeatedCapabilities.map((service, i) => (
                  <span key={`${service}-${i}`} role="listitem" aria-hidden={i >= content.whoWeAre.capabilities.length} className="flex items-center gap-7 font-poppins text-lg font-semibold text-charcoal/75 drop-shadow-[0_4px_8px_rgba(94,11,15,0.14)] md:gap-10 md:text-2xl">
                    {service}<span aria-hidden="true" className="text-sm font-normal text-blood/45">|</span>
                  </span>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-maroon text-white">
        <motion.div {...reveal} className="mx-auto flex max-w-[1180px] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:px-8 md:py-12">
          <p className="shrink-0 font-poppins text-xs font-bold uppercase tracking-[0.22em] text-sand">No fake promises</p>
          <div className="hidden h-16 w-px bg-white/20 md:block" />
          <p className="max-w-4xl font-poppins text-xl font-medium leading-8 md:text-2xl">{content.noPromises}</p>
        </motion.div>
      </section>

      <section id="opportunity" className="bg-warm py-16 md:py-24">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <SectionHeading eyebrow="The opportunity" title="Build now. Open with momentum." />
          <div className="grid gap-5 md:grid-cols-3">
            {content.opportunity.map((card, i) => (
              <motion.article {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} whileHover={reduceMotion ? undefined : { y: -5, boxShadow: "0 18px 42px rgba(32, 42, 48, 0.12)" }} key={`${card.title}-${i}`} className="rounded-xl border border-charcoal/10 bg-white p-7 md:p-8">
                <div className="mb-12 font-poppins text-5xl font-bold text-sand">0{i + 1}</div>
                <h3 className="font-poppins text-xl font-bold text-maroon">{card.title}</h3>
                <p className="mt-3 leading-7 text-muted">{card.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <div className="mb-8 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-blood">{content.visuals.eyebrow}</p>
              <h2 className="font-poppins text-3xl font-bold leading-tight text-maroon md:text-5xl">{content.visuals.title}</h2>
            </div>
            <p className="max-w-md leading-7 text-muted">{content.visuals.description}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-5">
            {content.visuals.images.map((image, i) => (
              <motion.figure
                {...reveal}
                key={image.src}
                className={`group relative overflow-hidden rounded-xl bg-charcoal ${i === 0 ? "col-span-2 aspect-[1.55] md:col-span-6 md:aspect-[1.35]" : "col-span-1 aspect-[0.82] md:col-span-3 md:aspect-[0.78]"}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={i === 0 ? "(max-width: 768px) 90vw, 56vw" : "(max-width: 768px) 44vw, 28vw"}
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/5 to-transparent" />
                <figcaption className="absolute bottom-4 left-4 right-3 font-poppins text-sm font-semibold text-white sm:bottom-6 sm:left-6 sm:text-lg">{image.label}</figcaption>
              </motion.figure>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-muted">{content.visuals.note}</p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <SectionHeading eyebrow="Scope of work" title="What we'll build for you." />
          <div className="grid gap-5 lg:grid-cols-6">
            {content.build.map((item, i) => (
              <motion.article {...reveal} whileHover={reduceMotion ? undefined : { y: -5, boxShadow: "0 18px 42px rgba(32, 42, 48, 0.12)" }} key={`${item.title}-${i}`} className={`rounded-xl border border-charcoal/10 p-7 md:p-8 ${i < 2 ? "lg:col-span-3" : i === 4 ? "lg:col-span-2" : "lg:col-span-2"}`}>
                <p className="mb-10 text-xs font-bold uppercase tracking-[0.16em] text-blood">{item.tag}</p>
                <h3 className="font-poppins text-xl font-bold text-charcoal">{item.title}</h3>
                <p className="mt-4 leading-7 text-muted">{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="grain bg-charcoal py-16 text-white md:py-24">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <SectionHeading eyebrow="How we work" title="Built in phases, ready for opening." light />
          <div className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {content.timeline.map((step, i) => (
              <motion.article {...reveal} key={`${step.title}-${i}`} className="relative bg-charcoal p-7 md:p-8">
                <div className="mb-10 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blood text-sm font-bold">{i + 1}</span>
                  <span className="h-px flex-1 bg-white/15" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-sand">{step.time}</p>
                <h3 className="mt-3 font-poppins text-lg font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{step.text}</p>
              </motion.article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-6 text-white/60">The ad budget for the pre-launch blast is agreed in advance and paid by Fuerza Force directly to Meta/Google.</p>
        </div>
      </section>

      <section className="bg-warm py-16 md:py-24">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div>
              <motion.p {...reveal} className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-blood">Investment</motion.p>
              <motion.h2 {...reveal} className="max-w-4xl font-poppins text-3xl font-bold leading-tight text-maroon md:text-5xl">Clear scope. Clear payment.</motion.h2>
            </div>
            <motion.a
              {...reveal}
              href={content.proposalDownload.href}
              download={content.proposalDownload.filename}
              whileHover={reduceMotion ? undefined : { y: -2, boxShadow: "0 12px 28px rgba(94, 11, 15, 0.14)" }}
              className="inline-flex min-h-[50px] w-fit items-center justify-center gap-2 rounded-md border border-maroon/15 bg-white px-5 py-3 text-sm font-bold text-maroon shadow-sm transition-colors hover:border-blood/40 hover:text-blood"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5">
                <path d="M10 2.5v9m0 0 3.5-3.5M10 11.5 6.5 8M3.5 13v3.5h13V13" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
              </svg>
              {content.proposalDownload.label}
            </motion.a>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
            <motion.div {...reveal} className="overflow-hidden rounded-xl bg-white shadow-sm">
              <div className="grid grid-cols-[1fr_auto] bg-maroon px-5 py-4 text-sm font-bold text-white md:px-7">
                <span>One-time build</span><span>PKR</span>
              </div>
              {content.buildPricing.map((item, i) => (
                <div key={`${item.name}-${i}`} className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-charcoal/8 px-5 py-5 md:px-7">
                  <div>
                    <p className="font-poppins font-semibold text-charcoal">{item.name}</p>
                    {item.note && <p className="mt-1 text-xs text-muted">{item.note}</p>}
                  </div>
                  <p className="font-poppins font-bold text-maroon">{item.price}</p>
                </div>
              ))}
              <div className="grid grid-cols-[1fr_auto] bg-sand px-5 py-6 md:px-7">
                <p className="font-poppins font-bold text-maroon">Total one-time build</p>
                <p className="font-poppins text-xl font-bold text-maroon">85,000</p>
              </div>
            </motion.div>

            <motion.div {...reveal} className="rounded-xl bg-charcoal p-7 text-white md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-sand">Growth Retainer</p>
              <p className="mt-4 font-poppins text-4xl font-bold">30,000</p>
              <p className="text-sm text-white/60">PKR per month from opening month</p>
              <div className="mt-8 flex h-3 overflow-hidden rounded-full bg-white/10" aria-label="PKR 20,000 platforms and AI tokens; PKR 10,000 labour">
                <div className="w-2/3 bg-blood" /><div className="w-1/3 bg-sand" />
              </div>
              <div className="mt-5 space-y-4 text-sm">
                <div className="flex justify-between gap-4"><span className="text-white/65">AI tokens & paid platforms</span><strong>20,000</strong></div>
                <div className="flex justify-between gap-4"><span className="text-white/65">Our labour</span><strong>10,000</strong></div>
              </div>
            </motion.div>
          </div>
          <motion.div {...reveal} className="mt-6 rounded-xl border border-blood/20 bg-white p-6 md:p-8">
            <div className="mb-7 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-blood">25% to start</p><h3 className="mt-2 font-poppins text-2xl font-bold text-maroon md:text-3xl">The rest after you open.</h3></div>
              <p className="text-sm text-muted">One advance + three instalments</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {content.payments.map((payment, i) => (
                <div key={`${payment.label}-${i}`} className="rounded-lg border border-charcoal/10 bg-warm p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-blood">{payment.sub}</p>
                  <p className="mt-3 min-h-10 text-sm font-semibold text-charcoal">{payment.label}</p>
                  <p className="mt-5 font-poppins text-xl font-bold text-maroon">{payment.amount}</p>
                  {i === 0 && <p className="mt-2 text-xs text-muted">Work starts immediately</p>}
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-muted">If opening is delayed, instalments shift with it. Domain and hosting are purchased in your name and paid by you directly.</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.35fr_0.65fr]">
            <SectionHeading eyebrow="FAQ" title="Good questions, answered clearly." />
            <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
              {content.faqs.map((faq, i) => (
                <details key={`${faq.q}-${i}`} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 font-poppins font-semibold text-charcoal">
                    {faq.q}<span className="text-xl text-blood transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="-mt-2 pb-6 pr-8 leading-7 text-muted">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grain bg-maroon py-16 text-white md:py-20">
        <motion.div {...reveal} className="mx-auto max-w-[1180px] px-5 text-center md:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-sand">Start the next phase</p>
          <h2 className="mx-auto mt-5 max-w-4xl font-poppins text-4xl font-bold leading-tight md:text-6xl">Let's open Fuerza Force with a full house.</h2>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md bg-blood px-7 py-4 font-poppins text-sm font-bold text-white ring-1 ring-white/10 transition hover:bg-[#b91827]">
              <WhatsAppIcon /> Book a Call
            </a>
            <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-md bg-white px-7 py-4 font-poppins text-sm font-bold text-charcoal transition hover:bg-sand">WhatsApp us</a>
          </div>
        </motion.div>
      </section>

      <footer className="bg-charcoal py-10 text-white">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-8 px-5 md:px-8">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-white p-2"><Image src="/zepra-logo.png" alt="Zepra Tech" width={130} height={64} className="h-12 w-auto" /></div>
          </div>
          <div className="grid gap-6 border-t border-white/10 pt-8 text-sm text-white/65 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p>{content.footer.address}</p>
              <p className="mt-2">PK {content.footer.pk} &nbsp; | &nbsp; US {content.footer.us}</p>
            </div>
            <div className="md:text-right">
              <a href="mailto:info@gozepra.tech" className="transition hover:text-white">info@gozepra.tech</a>
              <p className="mt-2"><a href="https://gozepra.tech" className="transition hover:text-white">gozepra.tech</a></p>
            </div>
          </div>
        </div>
      </footer>

      <a href={wa} target="_blank" rel="noreferrer" className="fixed bottom-4 left-4 right-4 z-50 flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-blood px-5 py-3 font-poppins text-sm font-bold text-white shadow-2xl md:hidden">
        <WhatsAppIcon /> Book a Meeting
      </a>
        </main>
      </>
    </MotionConfig>
  );
}
