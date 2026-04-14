import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Building2,
  CalendarRange,
  ChevronDown,
  Handshake,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  deckSections,
  eventsModule,
  finalActions,
  opportunityCards,
  quickFacts,
} from './content/deckContent';
import { useSectionObserver } from './hooks/useSectionObserver';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const scrollRef = useRef(null);
  const sectionRefs = useRef({});
  const statsRef = useRef([]);
  const horizontalRef = useRef(null);
  const [moduleOpen, setModuleOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(deckSections[0].id);
  const [countersReady, setCountersReady] = useState(false);

  useSectionObserver({
    root: scrollRef,
    sectionRefs,
    onSectionChange: setActiveSection,
  });

  useEffect(() => {
    const statsNodes = statsRef.current.filter(Boolean);
    const ctx = gsap.context(() => {
      statsNodes.forEach((node) => {
        const value = Number(node.dataset.value || 0);
        gsap.fromTo(
          node,
          { innerText: 0 },
          {
            innerText: value,
            duration: 2.8,
            snap: { innerText: 1 },
            ease: 'power2.out',
            scrollTrigger: { trigger: node, start: 'top 85%' },
            onUpdate() {
              const suffix = node.dataset.suffix || '';
              const prefix = node.dataset.prefix || '';
              node.innerText = `${prefix}${Math.floor(Number(node.innerText)).toLocaleString()}${suffix}`;
            },
            onComplete() {
              node.innerText = `${node.dataset.prefix || ''}${value.toLocaleString()}${node.dataset.suffix || ''}`;
            },
          }
        );
      });

      if (horizontalRef.current) {
        gsap.to(horizontalRef.current, {
          xPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: '#luxury-experience',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2.4,
          },
        });
      }
    }, scrollRef);

    setCountersReady(true);
    return () => ctx.revert();
  }, []);

  const jumpTo = (id) => {
    const target = sectionRefs.current[id];
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeMeta = useMemo(
    () => deckSections.find((section) => section.id === activeSection),
    [activeSection]
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-ink text-white">
      <div className="pointer-events-none fixed inset-0 bg-noise opacity-80" />

      <header className="pointer-events-none fixed left-0 right-0 top-0 z-40 px-5 py-5 md:px-8">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between">
          <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/10 bg-black/35 px-4 py-3 backdrop-blur-xl">
            <div className="h-2 w-2 rounded-full bg-gold shadow-[0_0_18px_rgba(198,169,107,0.9)]" />
            <div>
              <p className="font-display text-xl leading-none text-sand">The Dubai Mall</p>
              <p className="text-[10px] uppercase tracking-[0.38em] text-white/45">Investment Deck</p>
            </div>
          </div>
          <div className="pointer-events-auto hidden items-center rounded-full border border-white/10 bg-black/35 px-4 py-2 text-xs uppercase tracking-[0.32em] text-white/55 backdrop-blur-xl md:flex">
            {activeMeta?.eyebrow}
          </div>
        </div>
      </header>

      <nav className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 gap-3 rounded-full border border-white/10 bg-black/30 px-3 py-4 backdrop-blur-xl lg:flex lg:flex-col">
        {deckSections.map((section) => (
          <button
            key={section.id}
            onClick={() => jumpTo(section.id)}
            className="group flex items-center gap-3"
            aria-label={`Go to ${section.title}`}
          >
            <span
              className={`block h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                activeSection === section.id
                  ? 'bg-gold shadow-[0_0_18px_rgba(198,169,107,0.9)]'
                  : 'bg-white/25 group-hover:bg-white/70'
              }`}
            />
            <span
              className={`max-w-0 overflow-hidden whitespace-nowrap text-[10px] uppercase tracking-[0.28em] transition-all duration-300 group-hover:max-w-[220px] ${
                activeSection === section.id ? 'text-white' : 'text-white/55'
              }`}
            >
              {section.navLabel}
            </span>
          </button>
        ))}
      </nav>

      <div
        ref={scrollRef}
        className="relative h-screen snap-y snap-mandatory overflow-y-auto overflow-x-hidden scroll-smooth"
      >
        {deckSections.map((section, index) => (
          <SectionPanel
            key={section.id}
            section={section}
            index={index}
            sectionRefs={sectionRefs}
            statsRef={statsRef}
            countersReady={countersReady}
            horizontalRef={horizontalRef}
            jumpTo={jumpTo}
            setModuleOpen={setModuleOpen}
          />
        ))}
      </div>

      <AnimatePresence>
        {moduleOpen && <EventsDrawer onClose={() => setModuleOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

function SectionPanel({
  section,
  index,
  sectionRefs,
  statsRef,
  countersReady,
  horizontalRef,
  jumpTo,
  setModuleOpen,
}) {
  return (
    <section
      id={section.id}
      ref={(node) => {
        sectionRefs.current[section.id] = node;
      }}
      className="deck-panel relative flex min-h-screen snap-start items-end overflow-hidden"
    >
      <div className="absolute inset-0">
        <VideoLayer media={section.media} priority={index < 2} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(198,169,107,0.18),transparent_24%),linear-gradient(180deg,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.62)_55%,rgba(0,0,0,0.94)_100%)]" />
      </div>

      {section.id === 'luxury-experience' && (
        <div
          ref={horizontalRef}
          className="pointer-events-none absolute bottom-[10%] left-[6%] z-0 hidden w-[110vw] gap-5 2xl:flex"
        >
          {section.floatingCards?.map((card) => (
            <div
              key={card.title}
              className="w-[26vw] rounded-[32px] border border-white/10 bg-white/6 p-6 shadow-luxe backdrop-blur-xl"
            >
              <p className="text-xs uppercase tracking-[0.32em] text-gold">{card.label}</p>
              <p className="mt-6 font-display text-4xl leading-tight text-white">{card.title}</p>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/68">{card.copy}</p>
            </div>
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col px-5 pb-12 pt-32 md:px-8 md:pb-16 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={`${section.id === 'luxury-experience' ? 'max-w-3xl' : 'max-w-4xl'}`}
        >
          <p className="text-xs uppercase tracking-[0.44em] text-gold">{section.eyebrow}</p>
          <h1
            className={`mt-5 font-display leading-[0.92] text-sand ${
              section.id === 'luxury-experience'
                ? 'max-w-3xl text-5xl sm:text-6xl md:text-6xl lg:text-[clamp(4.4rem,5.2vw,6.4rem)]'
                : 'max-w-5xl text-5xl sm:text-6xl md:text-7xl lg:text-[clamp(5rem,7vw,8rem)]'
            }`}
          >
            {section.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/72 md:text-lg">
            {section.description}
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-12">
          <SectionBody
            section={section}
            jumpTo={jumpTo}
            statsRef={statsRef}
            countersReady={countersReady}
            setModuleOpen={setModuleOpen}
          />
        </div>
      </div>
    </section>
  );
}

function SectionBody({ section, jumpTo, statsRef, countersReady, setModuleOpen }) {
  if (section.id === 'opening') {
    return (
      <>
        <div className="md:col-span-8">
          <motion.button
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => jumpTo('why-this-property')}
            className="group inline-flex items-center gap-3 rounded-full border border-gold/40 bg-gold/15 px-7 py-4 text-sm uppercase tracking-[0.3em] text-sand shadow-luxe backdrop-blur-xl transition hover:bg-gold/20"
          >
            Explore Opportunity
            <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
          </motion.button>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-[28px] border border-white/10 bg-black/25 p-5 backdrop-blur-xl"
              >
                <p className="text-[10px] uppercase tracking-[0.34em] text-white/45">{fact.label}</p>
                <p className="mt-3 font-display text-4xl text-sand">{fact.value}</p>
                <p className="mt-2 text-sm leading-6 text-white/60">{fact.copy}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-4">
          <div className="h-full rounded-[32px] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.34em] text-gold">Live brief</p>
            <p className="mt-5 text-2xl font-semibold text-white">
              The world arrives here before it arrives anywhere else.
            </p>
            <p className="mt-5 text-sm leading-7 text-white/62">
              Leasing, cultural activations, dining concepts, and luxury brand showcases converge in one address built for global attention.
            </p>
            <div className="mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/50">
              Scroll or use the deck navigator
              <ChevronDown size={14} />
            </div>
          </div>
        </div>
      </>
    );
  }

  if (section.id === 'why-this-property') {
    return (
      <>
        <div className="md:col-span-7">
          <div className="grid gap-4 md:grid-cols-2">
            {section.stats.map((stat, i) => (
              <div
                key={stat.label}
                className="rounded-[30px] border border-white/10 bg-black/25 p-6 backdrop-blur-xl"
              >
                <p className="text-[10px] uppercase tracking-[0.34em] text-white/42">{stat.label}</p>
                <p
                  ref={(node) => {
                    statsRef.current[i] = node;
                  }}
                  data-value={stat.value}
                  data-prefix={stat.prefix || ''}
                  data-suffix={stat.suffix || ''}
                  className={`mt-4 font-display text-5xl text-sand transition-opacity duration-300 ${
                    countersReady ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {`${stat.prefix || ''}0${stat.suffix || ''}`}
                </p>
                <p className="mt-3 text-sm leading-7 text-white/62">{stat.copy}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="md:col-span-5">
          <div className="relative h-full overflow-hidden rounded-[32px] border border-gold/20 bg-black/30 p-6 backdrop-blur-xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_38%,rgba(198,169,107,0.18),transparent_12%),radial-gradient(circle_at_70%_52%,rgba(255,255,255,0.14),transparent_8%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent)]" />
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.34em] text-gold">Global hub</p>
              <h2 className="mt-4 font-display text-4xl text-sand">Four-hour access to high-intent audiences.</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/68">
                Downtown Dubai places brands at the intersection of tourism, residency, luxury hospitality, and landmark cultural footfall.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-3">
                {section.hubPoints.map((point) => (
                  <div key={point.city} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-white/40">{point.region}</p>
                    <p className="mt-2 text-lg font-semibold text-white">{point.city}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (section.id === 'retail-power') {
    return (
      <div className="md:col-span-12">
        <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[32px] border border-white/10 bg-black/28 p-6 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.34em] text-gold">Retail network</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {section.brands.map((brand, idx) => (
                <motion.div
                  key={brand.name}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: idx * 0.05, duration: 0.55 }}
                  whileHover={{ y: -5, scale: 1.01 }}
                  className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5"
                >
                  <p className="text-[10px] uppercase tracking-[0.32em] text-white/40">{brand.category}</p>
                  <p className="mt-5 font-display text-3xl text-sand">{brand.name}</p>
                  <p className="mt-3 text-sm leading-7 text-white/62">{brand.note}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.34em] text-gold">Proof of prestige</p>
            <div className="mt-5 space-y-4">
              {section.proofPoints.map((point) => (
                <div key={point.title} className="rounded-[24px] border border-white/10 bg-black/30 p-5">
                  <p className="text-lg font-semibold text-white">{point.title}</p>
                  <p className="mt-2 text-sm leading-7 text-white/62">{point.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section.id === 'luxury-experience') {
    return (
      <div className="md:col-span-12">
        <div className="grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="rounded-[32px] border border-white/10 bg-black/35 p-6 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.34em] text-gold">Fashion Avenue</p>
            <p className="mt-5 font-display text-4xl leading-tight text-sand">
              Luxury curated as theatre, service, and spectacle.
            </p>
            <div className="mt-8 space-y-4">
              {section.experiencePillars.map((pillar) => (
                <div key={pillar.title} className="rounded-[24px] border border-white/10 bg-white/[0.05] p-5">
                  <p className="text-white">{pillar.title}</p>
                  <p className="mt-2 text-sm leading-7 text-white/62">{pillar.copy}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl xl:pl-10">
            <p className="text-xs uppercase tracking-[0.34em] text-gold">Signature moments</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {section.signatureMoments.map((item) => (
                <div key={item.title} className="rounded-[26px] border border-white/10 bg-black/35 p-5">
                  <p className="text-sm uppercase tracking-[0.28em] text-white/42">{item.label}</p>
                  <p className="mt-3 font-display text-3xl text-sand">{item.title}</p>
                  <p className="mt-3 text-sm leading-7 text-white/62">{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section.id === 'dining-lifestyle') {
    return (
      <div className="md:col-span-12">
        <div className="grid gap-5 lg:grid-cols-3">
          {section.cards.map((card) => (
            <motion.div
              key={card.title}
              whileHover={{ y: -8 }}
              className="group rounded-[30px] border border-white/10 bg-black/30 p-6 backdrop-blur-xl"
            >
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">{card.tag}</p>
              <p className="mt-5 font-display text-4xl text-sand transition group-hover:translate-x-1">
                {card.title}
              </p>
              <p className="mt-4 text-sm leading-7 text-white/65">{card.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (section.id === 'attractions-entertainment') {
    return (
      <div className="md:col-span-12">
        <div className="grid gap-5 lg:grid-cols-4">
          {section.attractions.map((attraction) => (
            <div
              key={attraction.name}
              className="rounded-[30px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl"
            >
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">{attraction.type}</p>
              <p className="mt-4 font-display text-3xl text-sand">{attraction.name}</p>
              <p className="mt-3 text-sm leading-7 text-white/62">{attraction.copy}</p>
              <div className="mt-5 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-xs uppercase tracking-[0.28em] text-white/45">
                {attraction.metric}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section.id === 'events-platform') {
    return (
      <div className="md:col-span-12">
        <div className="grid gap-5 xl:grid-cols-[0.75fr_1.25fr]">
          <div className="rounded-[32px] border border-white/10 bg-black/28 p-6 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.34em] text-gold">Global stage</p>
            <div className="mt-8 space-y-4">
              {section.timeline.map((item) => (
                <div key={item.year} className="relative rounded-[24px] border border-white/10 bg-white/[0.04] p-5 pl-8">
                  <span className="absolute left-4 top-8 h-2 w-2 rounded-full bg-gold" />
                  <p className="text-[10px] uppercase tracking-[0.34em] text-white/40">{item.year}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-white/62">{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] border border-gold/15 bg-white/[0.04] p-6 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.34em] text-gold">Activation formats</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {section.platforms.map((platform) => (
                <div key={platform.title} className="rounded-[24px] border border-white/10 bg-black/32 p-5">
                  <p className="font-display text-3xl text-sand">{platform.title}</p>
                  <p className="mt-3 text-sm leading-7 text-white/62">{platform.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section.id === 'business-opportunities') {
    return (
      <div className="md:col-span-12">
        <div className="grid gap-5 lg:grid-cols-3">
          {opportunityCards.map((card) => {
            const Icon =
              card.type === 'leasing'
                ? Building2
                : card.type === 'sponsorship'
                  ? Handshake
                  : CalendarRange;
            return (
              <motion.div
                key={card.title}
                whileHover={{ y: -10, scale: 1.01 }}
                className="group rounded-[32px] border border-white/10 bg-black/35 p-6 shadow-luxe backdrop-blur-xl"
              >
                <div className="flex items-center justify-between">
                  <Icon className="text-gold" />
                  <span className="text-[10px] uppercase tracking-[0.34em] text-white/40">
                    {card.kicker}
                  </span>
                </div>
                <p className="mt-8 font-display text-4xl text-sand">{card.title}</p>
                <p className="mt-4 text-sm leading-7 text-white/65">{card.copy}</p>
                <ul className="mt-6 space-y-2 text-sm text-white/70">
                  {card.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() =>
                    card.type === 'events' ? setModuleOpen(true) : jumpTo('final-cta')
                  }
                  className="mt-8 inline-flex items-center gap-3 rounded-full border border-gold/35 bg-gold/10 px-5 py-3 text-xs uppercase tracking-[0.28em] text-sand transition group-hover:bg-gold/18"
                >
                  {card.cta}
                  <ArrowUpRight size={14} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  if (section.id === 'expandable-module') {
    return (
      <div className="md:col-span-12">
        <div className="grid gap-5 xl:grid-cols-[1fr_1.1fr]">
          <div className="rounded-[32px] border border-white/10 bg-black/30 p-6 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.34em] text-gold">Working module</p>
            <p className="mt-5 font-display text-5xl text-sand">Events Module</p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/65">
              A dedicated expansion layer for event partners to explore venue formats, audience capacity, signature moments, and booking pathways without leaving the deck.
            </p>
            <button
              onClick={() => setModuleOpen(true)}
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-gold/40 bg-gold/15 px-7 py-4 text-sm uppercase tracking-[0.3em] text-sand transition hover:bg-gold/20"
            >
              Open Events Module
              <ArrowUpRight size={15} />
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {eventsModule.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl"
              >
                <p className="text-[10px] uppercase tracking-[0.32em] text-gold">{item.label}</p>
                <p className="mt-4 font-display text-3xl text-sand">{item.title}</p>
                <p className="mt-3 text-sm leading-7 text-white/65">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="md:col-span-12">
      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[34px] border border-gold/20 bg-black/30 p-8 backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.36em] text-gold">Final invitation</p>
          <p className="mt-5 max-w-4xl font-display text-5xl leading-[0.96] text-sand md:text-7xl">
            Be where the world comes together.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            {finalActions.map((action) => (
              <motion.button
                key={action}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full border border-gold/40 bg-gold/12 px-7 py-4 text-sm uppercase tracking-[0.28em] text-sand transition hover:bg-gold/20"
              >
                {action}
              </motion.button>
            ))}
          </div>
        </div>
        <div className="rounded-[34px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.34em] text-gold">What happens next</p>
          <div className="mt-6 space-y-4">
            {section.nextSteps.map((step) => (
              <div key={step.title} className="rounded-[24px] border border-white/10 bg-black/35 p-5">
                <p className="text-lg font-semibold text-white">{step.title}</p>
                <p className="mt-2 text-sm leading-7 text-white/62">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function EventsDrawer({ onClose }) {
  return (
    <motion.aside
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/72 backdrop-blur-md"
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 26, stiffness: 220 }}
        className="absolute right-0 top-0 h-full w-full overflow-y-auto border-l border-white/10 bg-[#070707] shadow-luxe md:w-[78vw] xl:w-[62vw]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-black/60 px-6 py-5 backdrop-blur-xl md:px-8">
          <div>
            <p className="text-xs uppercase tracking-[0.34em] text-gold">Expanded module</p>
            <p className="mt-1 font-display text-4xl text-sand">Events at The Dubai Mall</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/70 transition hover:border-white/30 hover:text-white"
          >
            Close
          </button>
        </div>

        <div className="space-y-8 px-6 py-8 md:px-8">
          <div className="overflow-hidden rounded-[32px] border border-white/10 bg-black/35">
            <div className="relative h-[40vh] min-h-[320px]">
              <VideoLayer media={eventsModule.media} priority />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.12),rgba(0,0,0,0.82))]" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="text-xs uppercase tracking-[0.34em] text-gold">Immersive platform</p>
                <p className="mt-4 max-w-3xl font-display text-5xl leading-none text-sand">
                  Not just a venue. A global stage.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {eventsModule.metrics.map((metric) => (
              <div key={metric.label} className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
                <p className="text-[10px] uppercase tracking-[0.32em] text-white/42">{metric.label}</p>
                <p className="mt-4 font-display text-4xl text-sand">{metric.value}</p>
                <p className="mt-3 text-sm leading-7 text-white/65">{metric.copy}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-5 xl:grid-cols-[1fr_1fr]">
            <div className="rounded-[32px] border border-white/10 bg-black/35 p-6">
              <p className="text-xs uppercase tracking-[0.34em] text-gold">Past highlights</p>
              <div className="mt-6 space-y-4">
                {eventsModule.pastHighlights.map((item) => (
                  <div key={item.title} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-lg font-semibold text-white">{item.title}</p>
                    <p className="mt-2 text-sm leading-7 text-white/65">{item.copy}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[32px] border border-gold/20 bg-white/[0.04] p-6">
              <p className="text-xs uppercase tracking-[0.34em] text-gold">Booking pathways</p>
              <div className="mt-6 grid gap-4">
                {eventsModule.routes.map((route) => (
                  <div key={route.title} className="rounded-[24px] border border-white/10 bg-black/35 p-5">
                    <p className="font-display text-3xl text-sand">{route.title}</p>
                    <p className="mt-2 text-sm leading-7 text-white/65">{route.copy}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="rounded-full border border-gold/40 bg-gold/15 px-6 py-3 text-xs uppercase tracking-[0.28em] text-sand">
                  Book an Event
                </button>
                <button className="rounded-full border border-white/12 bg-white/[0.05] px-6 py-3 text-xs uppercase tracking-[0.28em] text-white/80">
                  Request Floorplan
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.aside>
  );
}

function VideoLayer({ media, priority = false }) {
  const [ready, setReady] = useState(priority);
  const [playlistIndex, setPlaylistIndex] = useState(0);
  const wrapperRef = useRef(null);
  const hasPoster = Boolean(media.poster);
  const playlist = media.playlist || [];
  const activeVideoSrc =
    playlist.length > 0 ? playlist[playlistIndex % playlist.length] : media.videoSrc;
  const hasVideo = Boolean(media.youtubeId || activeVideoSrc);

  useEffect(() => {
    if (priority || !hasVideo) return undefined;
    const node = wrapperRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasVideo, priority]);

  const youtubeSrc = media.youtubeId
    ? `https://www.youtube.com/embed/${media.youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${media.youtubeId}&playsinline=1&modestbranding=1&rel=0`
    : null;

  return (
    <div ref={wrapperRef} className="absolute inset-0 overflow-hidden">
      <div
        className={`absolute inset-0 transition duration-[3600ms] ${
          hasPoster ? 'scale-[1.03] bg-cover bg-center' : 'bg-transparent'
        }`}
        style={hasPoster ? { backgroundImage: `url(${media.poster})` } : undefined}
      />
      {ready && youtubeSrc && (
        <iframe
          className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 scale-[1.08] opacity-70"
          src={youtubeSrc}
          title={media.title}
          allow="autoplay; encrypted-media; picture-in-picture"
          loading="lazy"
        />
      )}
      {ready && activeVideoSrc && (
        <video
          className="absolute inset-0 h-full w-full scale-[1.04] object-cover opacity-80"
          key={activeVideoSrc}
          src={activeVideoSrc}
          autoPlay
          muted
          playsInline
          preload="metadata"
          onEnded={() => {
            if (playlist.length > 1) {
              setPlaylistIndex((current) => (current + 1) % playlist.length);
            }
          }}
          loop={playlist.length <= 1}
        />
      )}
    </div>
  );
}

export default App;
