import React from "react";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import CopyEmailButton from "@/components/CopyEmailButton";
import CorridorGraphic from "@/components/CorridorGraphic";
import SubnetDiagram from "@/components/SubnetDiagram";

const HOW_WE_WORK = [
  {
    index: "01",
    title: "Scout",
    description:
      "We look across borders, sectors and technologies for what's already working.",
  },
  {
    index: "02",
    title: "Translate",
    description:
      "We make innovations understandable and usable for new audiences: funders, governments, nonprofits and communities.",
  },
  {
    index: "03",
    title: "Land",
    description:
      "We find the partners, pilot sites and people needed to prove an idea in a new place, then hand off what works to those who can scale it.",
  },
];

const POSSIBILITIES_STEPS = [
  {
    step: "01",
    title: "Listen for demand",
    body: "Governments, development banks, nonprofits and communities name the problems they most need solved.",
  },
  {
    step: "02",
    title: "Scout the world",
    body: "We find solutions already working elsewhere, from nonprofits and public programs to early-stage ventures and scale-ups.",
  },
  {
    step: "03",
    title: "Soft landing",
    body: "We provide local context, partners, a pilot site and the right people around the table.",
  },
  {
    step: "04",
    title: "Pilot and measure",
    body: "We run time-bound pilots with clear measures of cost, reach and impact.",
  },
  {
    step: "05",
    title: "Scale or hand off",
    body: "What works moves on to funders, investors and public programs that can take it further.",
  },
];

const POSSIBILITIES_DIFFERENT = [
  {
    lead: "Inbound and demand-led:",
    detail: "we bring solutions in to meet a named need.",
  },
  {
    lead: "Open to every kind of solution:",
    detail: "nonprofits and public programs, not only startups.",
  },
  {
    lead: "Global South to Global South:",
    detail: "Latin American innovations can travel outward too.",
  },
  {
    lead: "Built with the ecosystem:",
    detail:
      "we connect accelerators, funders and implementers instead of competing with them.",
  },
];

const POSSIBILITIES_SERVES = [
  {
    lead: "Innovators:",
    detail: "a trusted first step into Latin America.",
  },
  {
    lead: "Governments and communities:",
    detail: "tested answers to pressing problems.",
  },
  {
    lead: "Funders and development banks:",
    detail: "a pipeline of proven, adaptable solutions.",
  },
  {
    lead: "Accelerators and networks:",
    detail: "a partner on the ground in the region.",
  },
];

const BITTENSOR_SERVICES = [
  {
    index: "01",
    title: "Strategic partnerships",
    headline: "Open doors founders can't reach alone.",
    body: "We represent a cohort of subnet founders directly, translating their technical work into language funders and institutions understand, and opening relationships that would otherwise take years to build.",
  },
  {
    index: "02",
    title: "Go-to-market onboarding",
    headline: "Product-market fit, then mission fit.",
    body: "We help founders find their market, build distribution channels and position their subnet for impact audiences. At the same time, we help nonprofits and foundations adopt Bittensor tools that cut operating costs. The translation runs both ways.",
  },
  {
    index: "03",
    title: "Miner Onboarding Academy",
    headline: "Diversity at the entry point.",
    body: "Quarterly bootcamps open the decentralized AI economy to women and people of color across the Global South, widening who gets to take part, not just who gets funded.",
  },
];

const BITTENSOR_SERVES = [
  {
    lead: "Subnet founders",
    detail:
      "often solo or two- to three-person technical teams who need partnerships and go-to-market support.",
  },
  {
    lead: "New builders",
    detail:
      "women and people of color in the Global South, reached through the Miner Onboarding Academy.",
  },
  {
    lead: "Impact organizations",
    detail:
      "nonprofits and NGOs gaining access to powerful, low-cost AI.",
  },
  {
    lead: "The Bittensor ecosystem",
    detail:
      "stronger and better capitalized as visibility and diversity grow.",
  },
];

const PROOF_METRICS = [
  {
    value: "200+",
    label: "Vetted facilitators in the UFacilitate global network",
  },
  {
    value: "40+",
    label: "Countries with active local facilitation reach",
  },
  {
    value: "5",
    label: "Bittensor subnets partnered through Bittensor Impact Lab",
  },
];

export default function Home() {
  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ============================================================
            HERO — Full-bleed architectural twilight photography + bottom-left editorial type
        ============================================================ */}
        <section className="relative min-h-[100svh] flex items-end overflow-hidden bg-[#05070a]">
          <img
            src="/hero-bridge.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-85 scale-[1.01]"
          />
          {/* Directional dark veil ensuring effortless readability bottom-left */}
          <div
            className="absolute inset-0 bg-gradient-to-tr from-[#05070a]/95 via-[#05070a]/72 to-[#05070a]/25"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-transparent to-[#05070a]/40"
            aria-hidden="true"
          />

          <div className="container-editorial relative z-10 pt-36 pb-16 sm:pb-24 lg:pb-28">
            <div className="max-w-4xl">
              <p className="eyebrow font-bold text-[#f1f2f3]/80 tracking-[0.2em] mb-6">
                Subnets for Good
              </p>

              <h1 className="text-hero font-light text-white">
                Finding what works anywhere, and helping it land where it&apos;s
                needed.
              </h1>

              <p className="mt-8 max-w-2xl text-lead font-light text-[#f1f2f3]/80">
                Subnets for Good is a platform for launching initiatives for
                good. We scout innovation around the world, translate it for new
                contexts, and help it take root in the communities, institutions
                and markets that need it.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  id="hero-cta-conversation"
                  href="#contact"
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-[3px] bg-[#f1f2f3] text-[#05070a] font-mono text-xs uppercase tracking-[0.12em] font-bold hover:bg-white transition-colors"
                >
                  Start the conversation
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                <a
                  id="hero-cta-partner"
                  href="mailto:andres@subnetsforgood.com?subject=Partnering%20with%20Subnets%20for%20Good"
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-[3px] border border-white/28 bg-[#05070a]/40 backdrop-blur-sm text-[#f1f2f3] font-mono text-xs uppercase tracking-[0.12em] hover:bg-[#f1f2f3] hover:text-[#05070a] hover:border-[#f1f2f3] transition-colors"
                >
                  Partner with us
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            OUR BELIEF — Asymmetric editorial dark band
        ============================================================ */}
        <section
          id="belief"
          className="section-dark section-pad border-t border-white/10"
        >
          <div className="container-editorial">
            <Reveal>
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                <div className="lg:col-span-4 lg:sticky lg:top-28">
                  <p className="eyebrow text-[#22c55e] mb-3">01 / Perspective</p>
                  <h2 className="text-section font-light text-[#f1f2f3]">
                    Our belief
                  </h2>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-lead-xl font-light text-[#f1f2f3] leading-[1.42]">
                    The solutions to many of the world&apos;s hardest problems
                    already exist, just not in the right place.{" "}
                    <span className="text-[#9ca3af]">
                      A tool built in Ghana could save lives in El Salvador. A
                      decentralized AI network could cut a nonprofit&apos;s
                      costs in half.
                    </span>
                  </p>
                  <p className="mt-8 text-lead font-light text-[#9ca3af] max-w-2xl">
                    Good ideas rarely travel on their own. Someone has to find
                    them, translate them, and help them land.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            WHY "SUBNETS" — Deep obsidian contrast band + architectural diagram
        ============================================================ */}
        <section
          id="why-subnets"
          className="section-black section-pad border-t border-white/10"
        >
          <div className="container-editorial">
            <Reveal>
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                <div className="lg:col-span-4">
                  <p className="eyebrow text-[#9ca3af] mb-3">02 / Architecture</p>
                  <h2 className="text-section font-light text-[#f1f2f3]">
                    Why &ldquo;subnets&rdquo;
                  </h2>
                  <SubnetDiagram />
                </div>

                <div className="lg:col-span-8 space-y-6 text-lead font-light text-[#d1d5db]">
                  <p className="text-[#f1f2f3]">
                    The name comes from Bittensor, a decentralized AI network
                    made up of subnets. Each subnet is a specialized network
                    focused on a single problem and rewarded for results.
                  </p>
                  <p className="text-[#9ca3af]">
                    We build the same way. Every Subnets for Good initiative has
                    one clear mission, its own partners, and measures that show
                    whether it&apos;s working. When one succeeds, it can grow on
                    its own.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            HOW WE WORK — Fusion Affairs signature 5-column hairline rows
        ============================================================ */}
        <section
          id="how-we-work"
          className="section-dark section-pad border-t border-white/10"
        >
          <div className="container-editorial">
            <Reveal>
              <div className="max-w-3xl">
                <p className="eyebrow text-[#22c55e] mb-4">03 / Method</p>
                <h2 className="text-display font-light text-[#f1f2f3]">
                  How we work
                </h2>
              </div>
            </Reveal>

            <div className="mt-14 sm:mt-20 border-t border-white/14">
              {HOW_WE_WORK.map((item, idx) => (
                <Reveal key={item.title} delayMs={idx * 70}>
                  <div className="grid sm:grid-cols-12 gap-6 sm:gap-10 py-10 sm:py-14 border-b border-white/14 items-baseline group transition-colors hover:bg-white/[0.02]">
                    <div className="sm:col-span-2">
                      <span className="font-mono text-xs tracking-[0.14em] text-[#9ca3af]">
                        {item.index}
                      </span>
                    </div>
                    <div className="sm:col-span-5">
                      <h3 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#f1f2f3]">
                        {item.title}
                      </h3>
                    </div>
                    <div className="sm:col-span-5">
                      <p className="text-base sm:text-lg font-light leading-relaxed text-[#a1a7b0]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            04 / PORTFOLIO — OUR INITIATIVES OVERVIEW
            Dedicated deep obsidian section framing the two clickable initiative cards
        ============================================================ */}
        <section
          id="initiatives"
          className="section-black section-pad border-t border-white/10"
        >
          <div className="container-editorial">
            <Reveal>
              <div className="max-w-3xl">
                <p className="eyebrow text-[#9ca3af] mb-4">04 / Portfolio</p>
                <h2 className="text-display font-light text-[#f1f2f3]">
                  Our initiatives
                </h2>
                <p className="mt-5 text-lead font-light text-[#a8aeb5] max-w-2xl">
                  Each initiative takes on one challenge, with its own partners
                  and its own measures of success.
                </p>
              </div>

              <div className="mt-12 sm:mt-14 grid md:grid-cols-2 gap-6 lg:gap-8">
                {/* Card 1: Possibilities Lab for the Americas */}
                <a
                  id="card-possibilities-lab"
                  href="#possibilities-lab"
                  className="group relative flex flex-col justify-between bg-[#0e1520] border border-white/12 rounded-sm overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:bg-[#131d2c] hover:border-[#D99B26]/50 hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D99B26]"
                >
                  <div
                    className="h-[3px] w-full bg-[#D99B26]"
                    aria-hidden="true"
                  />
                  <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-4xl sm:text-5xl font-light tracking-tighter text-[#D99B26]">
                        01
                      </span>
                      <p className="mt-5 eyebrow font-bold text-[#E5B043]">
                        Possibilities Lab for the Americas
                      </p>
                      <h3 className="mt-3 text-2xl sm:text-[1.65rem] font-light tracking-tight text-[#f1f2f3] leading-[1.2]">
                        A soft landing for social innovations ready to cross
                        borders.
                      </h3>
                      <p className="mt-4 text-base font-light leading-relaxed text-[#9ca3af]">
                        Proven solutions from anywhere, piloted in Latin America
                        and the Caribbean.
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10">
                      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] font-bold text-[#f1f2f3] group-hover:text-[#E5B043] transition-colors">
                        Explore
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                      </span>
                    </div>
                  </div>
                </a>

                {/* Card 2: Bittensor Impact Lab */}
                <a
                  id="card-bittensor-impact-lab"
                  href="#bittensor-impact-lab"
                  className="group relative flex flex-col justify-between bg-[#0e1520] border border-white/12 rounded-sm overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:bg-[#131d2c] hover:border-[#22C55E]/50 hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22C55E]"
                >
                  <div
                    className="h-[3px] w-full bg-[#22C55E]"
                    aria-hidden="true"
                  />
                  <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-4xl sm:text-5xl font-light tracking-tighter text-[#22C55E]">
                        02
                      </span>
                      <p className="mt-5 eyebrow font-bold text-[#22C55E]">
                        Bittensor Impact Lab
                      </p>
                      <h3 className="mt-3 text-2xl sm:text-[1.65rem] font-light tracking-tight text-[#f1f2f3] leading-[1.2]">
                        Bittensor founders know product-market fit. We help them
                        find mission fit.
                      </h3>
                      <p className="mt-4 text-base font-light leading-relaxed text-[#9ca3af]">
                        Decentralized AI, translated into tools the impact world
                        can use.
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10">
                      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] font-bold text-[#f1f2f3] group-hover:text-[#22C55E] transition-colors">
                        Explore
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                      </span>
                    </div>
                  </div>
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            INITIATIVE 1: POSSIBILITIES LAB FOR THE AMERICAS
            Warm editorial cream paper band with warm amber accents
        ============================================================ */}
        <section
          id="possibilities-lab"
          className="section-cream section-pad border-t-[3px] border-[#D99B26]"
        >
          <div className="container-editorial">
            <article>
              <Reveal>
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  <div className="lg:col-span-5">
                    <p className="eyebrow text-[#B37A12] font-bold mb-4">
                      Initiative 01 · Possibilities Lab for the Americas
                    </p>
                    <h3 className="text-section font-normal text-[#171310] leading-[1.08]">
                      A soft landing for social innovations ready to cross
                      borders.
                    </h3>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="text-lead font-normal text-[#171310]/78 leading-relaxed">
                      Solutions that save lives and money already exist across
                      the Global South, but they rarely travel. Most soft
                      landing programs carry Latin American startups out to the
                      US and Europe. We work the other way: we start with a need
                      named in Latin America and the Caribbean and bring proven
                      solutions in.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* What we do — 5-step architectural grid */}
              <Reveal className="mt-16 sm:mt-20">
                <p className="eyebrow text-[#171310]/55 mb-6">What we do</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 border-t border-b border-[#171310]/14 divide-y sm:divide-y-0 lg:divide-x divide-[#171310]/14">
                  {POSSIBILITIES_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="py-7 sm:py-8 lg:px-6 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <span className="font-mono text-xs tracking-[0.14em] text-[#B37A12] font-bold">
                          {item.step}
                        </span>
                        <h4 className="mt-3 text-lg font-medium tracking-tight text-[#171310]">
                          {item.title}
                        </h4>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#171310]/70">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* What makes it different | Who it serves */}
              <Reveal className="mt-14 sm:mt-16">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-0 lg:divide-x divide-[#171310]/14">
                  <div className="lg:pr-12">
                    <p className="eyebrow text-[#171310]/55 mb-6">
                      What makes it different
                    </p>
                    <ul className="space-y-4">
                      {POSSIBILITIES_DIFFERENT.map((item) => (
                        <li
                          key={item.lead}
                          className="flex items-start gap-3.5 text-base leading-relaxed text-[#171310]/78"
                        >
                          <span
                            className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#D99B26] shrink-0"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-medium text-[#171310]">
                              {item.lead}
                            </strong>{" "}
                            {item.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:pl-12">
                    <p className="eyebrow text-[#171310]/55 mb-6">
                      Who it serves
                    </p>
                    <ul className="space-y-4">
                      {POSSIBILITIES_SERVES.map((item) => (
                        <li
                          key={item.lead}
                          className="flex items-start gap-3.5 text-base leading-relaxed text-[#171310]/78"
                        >
                          <span
                            className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#15803d] shrink-0"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-medium text-[#171310]">
                              {item.lead}
                            </strong>{" "}
                            {item.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              {/* Field Example Callout + Concept Note CTA */}
              <Reveal className="mt-14 sm:mt-16">
                <div className="bg-[#fefbf6] border border-[#171310]/14 rounded-sm p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5">
                    <CorridorGraphic />
                  </div>
                  <div className="lg:col-span-7">
                    <p className="eyebrow text-[#171310]/50 mb-3">In Practice</p>
                    <p className="text-base sm:text-lg leading-relaxed text-[#171310]/85">
                      <strong className="font-medium text-[#171310]">
                        Example:
                      </strong>{" "}
                      helping a Ghanaian nonprofit pilot its low-cost mobility
                      ambulances in rural El Salvador, where remote communities
                      have long struggled to reach care. If it saves money and
                      lives, we help scale it across Central America.
                    </p>
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <a
                    id="cta-concept-note"
                    href="/docs/Possibilities_Lab_for_the_Americas_concept_note.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-[3px] bg-[#171310] text-[#f7f3eb] font-mono text-xs uppercase tracking-[0.12em] font-bold hover:bg-[#0e1b2b] transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    Read the concept note
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#171310]/50">
                    PDF · 2 pages
                  </span>
                </div>
              </Reveal>
            </article>
          </div>
        </section>

        {/* ============================================================
            INITIATIVE 2: BITTENSOR IMPACT LAB
            Deep midnight slate-navy band with brand green accents
        ============================================================ */}
        <section
          id="bittensor-impact-lab"
          className="section-navy section-pad border-t-[3px] border-[#22C55E]"
        >
          <div className="container-editorial">
            <article>
              <Reveal>
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  <div className="lg:col-span-5">
                    <p className="eyebrow text-[#22c55e] font-bold mb-4">
                      Initiative 02 · Bittensor Impact Lab
                    </p>
                    <h3 className="text-section font-light text-[#f1f2f3] leading-[1.08]">
                      Bittensor founders know product-market fit. We help them
                      find mission fit.
                    </h3>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="text-lead font-light text-[#a8aeb5] leading-relaxed">
                      Bittensor lets builders anywhere launch and monetize AI
                      networks without gatekeepers. But subnet founders in
                      emerging ecosystems face a double isolation: they lack
                      strategic partnerships and go-to-market support, and the
                      social impact sector doesn&apos;t know they exist.
                      Bittensor Impact Lab builds the bridge in both directions,
                      turning strong builders into strong ventures, and strong
                      ventures into tools the impact world can use.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* What we do — 3 hairline editorial rows */}
              <div className="mt-16 sm:mt-20">
                <p className="eyebrow text-[#9ca3af] mb-6">What we do</p>
                <div className="border-t border-white/14">
                  {BITTENSOR_SERVICES.map((service, idx) => (
                    <Reveal key={service.title} delayMs={idx * 70}>
                      <div className="grid lg:grid-cols-12 gap-5 lg:gap-10 py-9 sm:py-11 border-b border-white/14 items-baseline">
                        <div className="lg:col-span-1">
                          <span className="font-mono text-xs tracking-[0.14em] text-[#22c55e]">
                            {service.index}
                          </span>
                        </div>
                        <div className="lg:col-span-4">
                          <h4 className="text-2xl sm:text-3xl font-light tracking-tight text-[#f1f2f3]">
                            {service.title}
                          </h4>
                        </div>
                        <div className="lg:col-span-7">
                          <p className="text-base sm:text-lg leading-relaxed text-[#a8aeb5] font-light">
                            <strong className="font-medium text-[#f1f2f3]">
                              {service.headline}
                            </strong>{" "}
                            {service.body}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              {/* Who it serves — 4-column hairline grid */}
              <Reveal className="mt-16 sm:mt-20">
                <p className="eyebrow text-[#9ca3af] mb-6">Who it serves</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-white/14 divide-y sm:divide-y-0 lg:divide-x divide-white/14">
                  {BITTENSOR_SERVES.map((item) => (
                    <div
                      key={item.lead}
                      className="py-7 sm:py-8 lg:px-6 first:lg:pl-0 last:lg:pr-0"
                    >
                      <h4 className="text-base font-medium text-[#f1f2f3]">
                        {item.lead}
                      </h4>
                      <p className="mt-2.5 text-sm font-light leading-relaxed text-[#9ca3af]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Field Example Callout */}
                <div className="mt-14 sm:mt-16 bg-[#13223b] border border-white/12 rounded-sm p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5">
                    <CorridorGraphic
                      theme="dark"
                      topLabel="BITTENSOR → SOCIAL IMPACT"
                      leftLabel="YANEZ"
                      leftSublabel="SUBNET 54"
                      leftColor="#C02990"
                      rightLabel="QACC AFRICA"
                      rightSublabel="IMPACT PARTNER"
                      rightColor="#22C55E"
                      chevronColor="#22C55E"
                    />
                  </div>
                  <div className="lg:col-span-7">
                    <p className="eyebrow text-[#9ca3af] mb-3">In Practice</p>
                    <p className="text-base sm:text-lg font-light leading-relaxed text-[#d1d5db]">
                      <strong className="font-medium text-[#f1f2f3]">
                        Example:
                      </strong>{" "}
                      helping{" "}
                      <a
                        href="https://yanez.ai"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#f1f2f3] underline underline-offset-4 decoration-[#22c55e]/60 hover:decoration-[#22c55e] transition-colors"
                      >
                        Yanez
                      </a>
                      , a privacy-first{" "}
                      <a
                        href="https://bittensor.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#f1f2f3] underline underline-offset-4 decoration-[#22c55e]/60 hover:decoration-[#22c55e] transition-colors"
                      >
                        Bittensor
                      </a>{" "}
                      subnet, pilot proof of humanity with the{" "}
                      <a
                        href="https://qacc.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#f1f2f3] underline underline-offset-4 decoration-[#22c55e]/60 hover:decoration-[#22c55e] transition-colors"
                      >
                        Queer &amp; Allied Chamber of Commerce Africa
                      </a>
                      , where a member list can become a risk list. If it keeps
                      members safe and fake accounts out, we help scale it
                      across Africa&apos;s LGBTQ+ networks.
                    </p>
                  </div>
                </div>

                {/* Download the one-pager CTA */}
                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <a
                    id="cta-bittensor-one-pager"
                    href="/docs/Bittensor_Impact_Lab_One_Pager.pdf"
                    download="Bittensor_Impact_Lab_One_Pager.pdf"
                    className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-[3px] bg-[#f1f2f3] text-[#05070a] font-mono text-xs uppercase tracking-[0.12em] font-bold hover:bg-white transition-colors"
                  >
                    <ArrowDownToLine className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                    Download the one-pager
                  </a>

                  <a
                    href="/docs/Bittensor_Impact_Lab_One_Pager.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#9ca3af] hover:text-[#f1f2f3] transition-colors"
                  >
                    Preview PDF
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </Reveal>
            </article>
          </div>
        </section>

        {/* ============================================================
            WHAT'S NEXT — Compact architectural hairline band
        ============================================================ */}
        <section
          id="whats-next"
          className="section-black py-20 sm:py-24 border-t border-white/10"
        >
          <div className="container-editorial">
            <Reveal>
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4">
                  <p className="eyebrow text-[#9ca3af] mb-2">Pipeline</p>
                  <h2 className="text-2xl sm:text-3xl font-light text-[#f1f2f3]">
                    What&apos;s next
                  </h2>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-lead font-light text-[#d1d5db]">
                    New initiatives launch when we find a real need and an
                    innovation ready to meet it. Have one in mind? We&apos;d
                    like to hear it.
                  </p>
                </div>
                <div className="lg:col-span-2 lg:flex lg:justify-end">
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#22c55e] hover:text-[#f1f2f3] transition-colors"
                  >
                    Get in touch
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            WHY US — Fusion Affairs asymmetric 1fr : 2fr metrics & proof split
        ============================================================ */}
        <section
          id="why-us"
          className="section-dark section-pad border-t border-white/10"
        >
          <div className="container-editorial">
            <Reveal>
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                <div className="lg:col-span-5">
                  <p className="eyebrow text-[#22c55e] mb-4">05 / Credibility</p>
                  <h2 className="text-display font-light text-[#f1f2f3]">
                    Why us
                  </h2>
                  <div className="mt-8 space-y-5 text-base sm:text-lg font-light leading-relaxed text-[#a8aeb5]">
                    <p>
                      Subnets for Good grew out of UFacilitate, a global network
                      of 200+ vetted facilitators in 40+ countries trusted by
                      the IDB, the Gates Foundation, The Nature Conservancy and
                      the Mastercard Foundation.
                    </p>
                    <p>
                      Through Bittensor Impact Lab, we already partner with five
                      Bittensor subnets, and more are in conversation.
                    </p>
                    <p className="text-[#f1f2f3]">
                      Few organizations understand both worlds. Accelerators for
                      social entrepreneurs rarely know decentralized AI, and
                      crypto accelerators rarely know go-to-market and
                      organizational capacity. We sit where the two meet.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 lg:pt-10">
                  <div className="grid sm:grid-cols-3 border-t sm:border-t-0 border-white/14 divide-y sm:divide-y-0">
                    {PROOF_METRICS.map((metric) => (
                      <div
                        key={metric.value}
                        className="py-8 sm:py-10 sm:px-7 sm:border-l border-white/14 flex flex-col justify-between"
                      >
                        <span className="font-mono text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter tabular-nums text-[#f1f2f3]">
                          {metric.value}
                        </span>
                        <p className="mt-4 text-sm font-light leading-relaxed text-[#9ca3af]">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 pt-8 border-t border-white/12">
                    <p className="eyebrow text-[#6b7280] mb-4">
                      Institutions that have trusted UFacilitate
                    </p>
                    <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-light text-[#d1d5db]">
                      <span>Inter-American Development Bank</span>
                      <span>Gates Foundation</span>
                      <span>The Nature Conservancy</span>
                      <span>Mastercard Foundation</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            WHO WE ARE — Warm editorial paper band for founder profile
        ============================================================ */}
        <section id="who-we-are" className="section-cream section-pad">
          <div className="container-editorial">
            <Reveal>
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                <div className="lg:col-span-5">
                  <p className="eyebrow text-[#171310]/55 mb-4">06 / Leadership</p>
                  <h2 className="text-section font-light text-[#171310]">
                    Who we are
                  </h2>
                  <div className="mt-10 pt-8 border-t border-[#171310]/14">
                    <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#171310]">
                      Andrés Márquez-Lara
                    </h3>
                    <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#9d1e74] font-bold">
                      Founder &amp; Chief Connector
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 lg:pt-12">
                  <p className="text-lead-xl font-light text-[#171310] leading-[1.42]">
                    Social entrepreneur with 20 years in social impact and
                    international development. Founder of UFacilitate, adjunct
                    faculty at Georgetown and GWU, and in crypto since 2017.
                  </p>

                  <div className="mt-12 pt-8 border-t border-[#171310]/14 grid grid-cols-2 sm:grid-cols-4 gap-6">
                    <div>
                      <p className="font-mono text-lg text-[#171310]">20 yrs</p>
                      <p className="mt-1 text-xs text-[#171310]/62">
                        Social impact &amp; development
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-lg text-[#171310]">
                        UFacilitate
                      </p>
                      <p className="mt-1 text-xs text-[#171310]/62">Founder</p>
                    </div>
                    <div>
                      <p className="font-mono text-lg text-[#171310]">
                        Georgetown
                      </p>
                      <p className="mt-1 text-xs text-[#171310]/62">
                        &amp; GWU Adjunct Faculty
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-lg text-[#171310]">2017</p>
                      <p className="mt-1 text-xs text-[#171310]/62">
                        In crypto &amp; web3
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            CLOSING CTA — Deep obsidian architectural finale
        ============================================================ */}
        <section
          id="contact"
          className="section-black section-pad border-t border-white/10"
        >
          <div className="container-editorial">
            <Reveal>
              <div className="max-w-4xl">
                <p className="eyebrow text-[#22c55e] mb-5">07 / Contact</p>
                <h2 className="text-hero font-light text-white">
                  Let&apos;s build something that travels
                </h2>
                <p className="mt-7 text-lead font-light text-[#9ca3af] max-w-2xl">
                  We launch a small number of initiatives at a time, with
                  partners who share the mission. If you&apos;re a funder, an
                  innovator, or an organization with a problem worth solving,
                  let&apos;s talk.
                </p>

                <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6">
                  <a
                    id="cta-footer-conversation"
                    href="mailto:andres@subnetsforgood.com?subject=Subnets%20for%20Good%20%E2%80%94%20Let%27s%20Talk"
                    className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-[3px] bg-[#f1f2f3] text-[#05070a] font-mono text-xs uppercase tracking-[0.12em] font-bold hover:bg-white transition-colors"
                  >
                    Start the conversation
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>

                  <CopyEmailButton email="andres@subnetsforgood.com" />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ============================================================
          FOOTER — Fusion Affairs 2-column architectural black footer
      ============================================================ */}
      <footer className="section-black border-t border-white/12 py-16 lg:py-20">
        <div className="container-editorial">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-start">
            <div>
              <a href="#top" aria-label="Subnets for Good — Back to top">
                <img
                  src="/logo.png"
                  alt="Subnets for Good"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
              </a>
              <p className="mt-6 text-sm font-light text-[#9ca3af] max-w-sm leading-relaxed">
                A platform for launching initiatives for good — scouting what
                works anywhere, and helping it land where it&apos;s needed.
              </p>
              <a
                href="mailto:andres@subnetsforgood.com"
                className="inline-block mt-4 font-mono text-xs tracking-[0.06em] text-[#f1f2f3]/75 hover:text-[#f1f2f3] transition-colors"
              >
                andres@subnetsforgood.com
              </a>
            </div>

            <div className="lg:flex lg:justify-end">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-3.5 text-lg sm:text-xl font-light text-[#9ca3af]">
                <a
                  href="#belief"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  Our belief
                </a>
                <a
                  href="#possibilities-lab"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  Possibilities Lab for the Americas
                </a>
                <a
                  href="#why-subnets"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  Why &ldquo;subnets&rdquo;
                </a>
                <a
                  href="#bittensor-impact-lab"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  Bittensor Impact Lab
                </a>
                <a
                  href="#how-we-work"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  How we work
                </a>
                <a
                  href="#why-us"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  Why us
                </a>
                <a
                  href="#who-we-are"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  Who we are
                </a>
                <a
                  href="#contact"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  Contact
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-white/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs font-mono text-[#6b7280]">
            <p>&copy; 2026 Subnets for Good. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="/docs/Possibilities_Lab_for_the_Americas_concept_note.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f1f2f3] transition-colors"
              >
                Possibilities Lab for the Americas Concept Note (PDF)
              </a>
              <a
                href="/docs/Bittensor_Impact_Lab_One_Pager.pdf"
                download="Bittensor_Impact_Lab_One_Pager.pdf"
                className="hover:text-[#f1f2f3] transition-colors"
              >
                Bittensor Impact Lab One-Pager (PDF)
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
