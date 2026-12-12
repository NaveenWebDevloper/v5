import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Calculator, Check, Layers, Sparkles } from 'lucide-react';
import {
  V5_SERVICES,
  V5_CORE_VALUES,
  V5_TESTIMONIALS,
  V5_INSIGHTS,
  V5_OFFICES,
  V5Insight,
} from '../../data/v5techData';
import { SafeImage } from '../SafeImage';

interface VersionProps {
  onOpenBooking: (opts?: { service?: string; date?: string; scope?: string }) => void;
  onOpenInsight: (insight: V5Insight) => void;
}

const TICKER_ITEMS = [
  'IT CONSULTING',
  'AI INTEGRATION',
  'GLOBAL STAFFING',
  'RPO SERVICES',
  'PAYROLL OPERATIONS',
  'CLOUD ARCHITECTURE',
  'DIGITAL TRANSFORMATION',
];

export const Version02KineticGrid: React.FC<VersionProps> = ({ onOpenBooking, onOpenInsight }) => {
  const [track, setTrack] = useState<'consulting' | 'staffing' | 'rpo' | 'payroll'>('consulting');
  const [teamSize, setTeamSize] = useState<number>(6);
  const [hub, setHub] = useState<'USA' | 'India' | 'UK' | 'Australia'>('USA');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(V5_SERVICES[0].id);

  const estimatedShortlistDays =
    track === 'consulting' ? 7 : track === 'staffing' ? (teamSize > 10 ? 14 : 9) : track === 'rpo' ? 10 : 5;
  const recommendedCadence =
    teamSize <= 4
      ? 'Dedicated Lead + Embedded Pod'
      : teamSize <= 12
        ? 'Cross-Functional Delivery Squad'
        : 'Enterprise Multi-Hub Program';

  const trackLabelMap = {
    consulting: 'IT Consulting & AI Transformation',
    staffing: 'Global Staffing Solutions',
    rpo: 'RPO Services',
    payroll: 'Global Payroll Services',
  };

  return (
    <div
      className="min-h-screen bg-white text-[#09090B] pb-24"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      {/* Top Bar Contract: 3 zones */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#v2-top"
            className="text-lg font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            V5 Tech.
          </a>

          <nav className="hidden md:flex items-center gap-7 px-6 py-2 rounded-full border border-slate-200/90 bg-white shadow-2xs text-xs font-medium tracking-wider uppercase text-slate-600">
            <a href="#v2-expertise" className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0">
              Expertise
            </a>
            <a href="#v2-estimator" className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0">
              Estimator
            </a>
            <a href="#v2-values" className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0">
              Approach
            </a>
            <a href="#v2-insights" className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0">
              Insights
            </a>
            <a href="#v2-offices" className="hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0">
              Offices
            </a>
          </nav>

          <button
            type="button"
            onClick={() => onOpenBooking({ service: trackLabelMap[track] })}
            className="px-5 py-2.5 rounded-full bg-zinc-950 text-white text-xs font-semibold tracking-wide hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
          >
            Book a Call
          </button>
        </div>
      </header>

      {/* Hero with Faint Architectural Blueprint Grid */}
      <section id="v2-top" className="architectural-grid relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-28">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.06] text-zinc-950"
            style={{ fontFamily: "'Outfit', sans-serif", textWrap: 'balance' }}
          >
            Building{' '}
            <span className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 align-middle mx-1">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
            </span>{' '}
            Intelligent Systems &amp; Teams That Drive{' '}
            <span className="text-slate-400">Real Growth</span>
          </motion.h1>

          <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Strategic <span className="font-semibold text-zinc-950">IT consulting, AI engineering, and global staffing</span> engineered to scale enterprise products faster across four continents.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenBooking({ service: 'IT Consulting & AI Transformation' })}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-zinc-950 text-white text-sm font-semibold hover:bg-zinc-800 transition-colors"
            >
              <span>Schedule Discovery Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#v2-estimator"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-200 text-zinc-900 text-sm font-semibold hover:border-slate-300 transition-colors shadow-2xs"
            >
              <span>Scope Estimator</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Angled Kinetic Perspective Marquee (TheDevDale signature) */}
        <div className="mt-20 -rotate-1 border-y border-slate-200 bg-white/95 py-5 overflow-hidden shadow-xs">
          <div className="animate-marquee-fast flex items-center gap-10">
            {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <div key={idx} className="flex items-center gap-10 shrink-0">
                <span
                  className="text-xl sm:text-2xl font-bold tracking-tight text-slate-300 hover:text-indigo-600 transition-colors"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {item}
                </span>
                <span className="text-indigo-500 font-bold" aria-hidden="true">
                  ·
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Showcase (TheDevDale signature two-tone headline) */}
      <section id="v2-expertise" className="max-w-6xl mx-auto px-6 py-20">
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-3 text-xs font-semibold tracking-widest uppercase text-indigo-600 mb-3">
            <span className="w-8 h-px bg-indigo-600" aria-hidden="true" />
            <span>Expertise</span>
          </div>
          <h2
            className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-zinc-950"
            style={{ fontFamily: "'Outfit', sans-serif", textWrap: 'balance' }}
          >
            Digital <span className="text-slate-400">Solutions</span>
            <br />
            Built for <span className="text-indigo-600">Convergence.</span>
          </h2>
          <p className="mt-4 text-base text-slate-600 max-w-xl leading-relaxed">
            From bespoke cloud modernization and AI workflows to dedicated RPO and multi-country payroll, V5 Tech delivers unified execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {V5_SERVICES.slice(0, 3).map((service) => {
            const active = selectedServiceId === service.id;
            return (
              <div
                key={service.id}
                onClick={() => setSelectedServiceId(service.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedServiceId(service.id)}
                className={`group rounded-2xl border p-5 transition-all cursor-pointer bg-white ${
                  active ? 'border-indigo-600 shadow-md' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 mb-5">
                  <SafeImage
                    src={service.image}
                    alt={service.title}
                    titleFallback={service.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="text-xs font-semibold text-indigo-600 mb-1.5">
                  {service.number} · {service.category}
                </div>
                <h3 className="text-xl font-bold text-zinc-950" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{service.shortDesc}</p>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-zinc-900">
                  <span>{service.timeline}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenBooking({ service: service.title });
                    }}
                    className="text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
                  >
                    Engage <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4th Pillar Full-Width Architectural Bar: Payroll Services */}
        <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-indigo-600 mb-1">
              04 · Workforce Compliance &amp; Multi-Region Payroll
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-950" style={{ fontFamily: "'Outfit', sans-serif" }}>
              {V5_SERVICES[3].title}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">{V5_SERVICES[3].fullDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => onOpenBooking({ service: V5_SERVICES[3].title })}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 text-white text-xs sm:text-sm font-semibold hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
          >
            Configure Payroll
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Interactive Scope & Velocity Estimator */}
      <section id="v2-estimator" className="bg-slate-50 border-y border-slate-200 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-3">
                <Calculator className="w-4 h-4" />
                <span>Interactive Engagement Estimator</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950"
                style={{ fontFamily: "'Outfit', sans-serif", textWrap: 'balance' }}
              >
                Size Your Delivery Pod &amp; Shortlist Timeline
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Select your practice track, target specialist headcount, and primary delivery region to preview V5 Tech&apos;s deployment cadence.
              </p>

              <div className="mt-8 space-y-4">
                {V5_TESTIMONIALS.slice(0, 2).map((t) => (
                  <div key={t.name} className="p-4 rounded-xl bg-white border border-slate-200">
                    <p className="text-xs text-slate-600 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                    <div className="mt-2.5 text-xs font-semibold text-zinc-900">
                      {t.name} · {t.role}, {t.company}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    1. Primary Track
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['consulting', 'staffing', 'rpo', 'payroll'] as const).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setTrack(key)}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-semibold capitalize transition-colors ${
                          track === key
                            ? 'bg-indigo-600 border-indigo-600 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {key === 'rpo' ? 'RPO' : key}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      2. Target Team / Role Count
                    </label>
                    <span
                      className="text-sm font-bold text-indigo-600 tabular-nums"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {teamSize} Specialists
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={25}
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    3. Delivery Region
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['USA', 'India', 'UK', 'Australia'] as const).map((region) => (
                      <button
                        key={region}
                        type="button"
                        onClick={() => setHub(region)}
                        className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-colors ${
                          hub === region
                            ? 'bg-zinc-950 border-zinc-950 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {region}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
                  <div>
                    <div className="text-xs text-slate-500">Initial Shortlist</div>
                    <div
                      className="text-xl font-bold text-zinc-950 mt-0.5"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {estimatedShortlistDays} Days
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Recommended Model</div>
                    <div className="text-sm font-bold text-zinc-950 mt-1">{recommendedCadence}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Compliance Hub</div>
                    <div className="text-sm font-bold text-indigo-600 mt-1">{hub} Operations</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      service: trackLabelMap[track],
                      scope: `${teamSize} specialists via ${hub} hub (${recommendedCadence})`,
                    })
                  }
                  className="w-full py-3 rounded-xl bg-zinc-950 text-white text-sm font-semibold hover:bg-zinc-800 transition-colors inline-flex items-center justify-center gap-2"
                >
                  Book Consultation With This Scope
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values & Insights */}
      <section id="v2-values" className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {V5_CORE_VALUES.map((val) => (
            <div key={val.number} className="p-6 rounded-2xl border border-slate-200 bg-white">
              <div className="text-xs font-mono text-indigo-600 mb-2">{val.number}</div>
              <h3 className="text-xl font-bold text-zinc-950" style={{ fontFamily: "'Outfit', sans-serif" }}>
                {val.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>

        <div id="v2-insights" className="pt-8 border-t border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Engineering &amp; Recruiting Insights
            </h2>
            <span className="text-xs text-slate-500">Click any briefing to read</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {V5_INSIGHTS.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => onOpenInsight(post)}
                className="text-left p-5 rounded-2xl border border-slate-200 hover:border-indigo-400 transition-colors bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-slate-500 mb-2">
                    <span className="text-indigo-600 font-semibold">{post.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-base font-bold text-zinc-950 leading-snug">{post.title}</h3>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                  Read Briefing <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Contrast Architectural Footer */}
      <footer id="v2-offices" className="bg-zinc-950 text-zinc-200 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 border-b border-zinc-800">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Ready to Converge Technology &amp; Talent?
              </h2>
              <p className="text-sm text-zinc-400 mt-2">
                Speak directly with our advisory leads in Sterling, Hyderabad, Wokingham, or Thornton.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking({ service: 'IT Consulting & AI Transformation' })}
              className="px-6 py-3 rounded-full bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-colors whitespace-nowrap shrink-0 self-start"
            >
              Schedule a Call
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10">
            {V5_OFFICES.map((office) => (
              <div key={office.id}>
                <div className="text-xs font-semibold text-indigo-400 mb-1">{office.country}</div>
                <div className="text-base font-bold text-white">{office.city}</div>
                <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">{office.address}</p>
                <p className="text-xs font-mono text-zinc-300 mt-2">{office.phone}</p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
            <span className="inline-flex items-center gap-2 text-zinc-300 font-medium">
              <Layers className="w-4 h-4 text-indigo-400" />
              V5 Tech Innovations · info@v5tech.ai
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              All Rights Reserved by V5 Tech Innovations © 2026
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
