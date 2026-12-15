import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, ChevronRight, Globe, MapPin, Phone } from 'lucide-react';
import {
  V5TECH_ASSETS,
  V5_SERVICES,
  V5_CORE_VALUES,
  V5_TESTIMONIALS,
  V5_OFFICES,
  V5_INSIGHTS,
  V5Insight,
} from '../../data/v5techData';
import { SafeImage } from '../SafeImage';

interface VersionProps {
  onOpenBooking: (opts?: { service?: string; date?: string; scope?: string }) => void;
  onOpenInsight: (insight: V5Insight) => void;
}

export const Version03ObsidianAI: React.FC<VersionProps> = ({ onOpenBooking, onOpenInsight }) => {
  const [activeHubId, setActiveHubId] = useState(V5_OFFICES[0].id);
  const [expandedService, setExpandedService] = useState(V5_SERVICES[0].id);
  const [hireCount, setHireCount] = useState(12);
  const [contactEmail, setContactEmail] = useState('');
  const [contactNote, setContactNote] = useState('');
  const [contactErr, setContactErr] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const activeHub = V5_OFFICES.find((o) => o.id === activeHubId) || V5_OFFICES[0];

  const traditionalDays = Math.round(hireCount * 4.5 + 24);
  const v5Days = Math.round(hireCount * 1.4 + 7);
  const estimatedHoursSaved = hireCount * 18;

  const handleQuickIntake = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactErr('Please enter a valid work email address.');
      return;
    }
    setContactErr('');
    setContactSent(true);
  };

  return (
    <div
      className="min-h-screen bg-[#09090B] text-[#F8FAFC] pb-24 tracking-wide"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Top Bar Contract: 3 zones */}
      <header className="sticky top-0 z-30 bg-[#09090B]/90 backdrop-blur-md border-b border-zinc-800/90">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#v3-top"
            className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            V5 Tech
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400">
            <a href="#v3-practices" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Practices
            </a>
            <a href="#v3-hubs" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Global Hubs
            </a>
            <a href="#v3-velocity" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Impact
            </a>
            <a href="#v3-insights" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Insights
            </a>
            <a href="#v3-contact" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => onOpenBooking({ service: 'IT Consulting & AI Transformation' })}
            className="px-4 py-2 rounded-lg bg-amber-500 text-zinc-950 text-xs font-semibold hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            Book Consultation
          </button>
        </div>
      </header>

      {/* Split Hero with Global Hub Selector & Full-Width KPI Row Below */}
      <section id="v3-top" className="architectural-grid-dark border-b border-zinc-800/80 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-medium text-amber-400 mb-3">
                  Enterprise IT Consulting · AI Integration · Global RPO
                </p>
                <h1
                  className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.06] text-white"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif", textWrap: 'balance' }}
                >
                  Where Enterprise Technology &amp; Global Talent Converge.
                </h1>
                <p className="mt-5 text-base text-zinc-300 leading-relaxed max-w-xl">
                  V5 Tech Innovations architects resilient cloud and AI platforms while deploying vetted technical squads and compliant payroll across North America, Europe, India, and Australia.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBooking({ service: 'IT Consulting & AI Transformation' })}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-amber-500 text-zinc-950 text-sm font-semibold hover:bg-amber-400 transition-colors"
                >
                  <span>Schedule Executive Briefing</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href="#v3-practices"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-zinc-700 text-zinc-200 text-sm font-medium hover:border-zinc-500 hover:text-white transition-colors"
                >
                  Explore Capabilities
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[340px] rounded-xl overflow-hidden border border-zinc-800 bg-[#111114]">
                <SafeImage
                  src={V5TECH_ASSETS.heroSculpture}
                  alt="Precision architectural dark aluminum and glass sculpture representing V5 Tech AI engineering"
                  titleFallback="V5 Tech Enterprise Architecture"
                  dark
                  className="w-full h-full lg:h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5 flex flex-col justify-end">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {V5_OFFICES.map((office) => (
                      <button
                        key={office.id}
                        type="button"
                        onClick={() => setActiveHubId(office.id)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                          activeHubId === office.id
                            ? 'bg-amber-500 text-zinc-950'
                            : 'bg-zinc-900/90 text-zinc-300 border border-zinc-700 hover:border-zinc-500'
                        }`}
                      >
                        {office.city}
                      </button>
                    ))}
                  </div>
                  <div className="text-xs text-amber-400 font-medium">{activeHub.region} · {activeHub.timezone}</div>
                  <div className="text-sm font-semibold text-white mt-0.5">{activeHub.focus}</div>
                  <div className="text-xs text-zinc-300 mt-1 font-mono">{activeHub.phone}</div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width KPI Row Below Split */}
          <div className="mt-10 pt-8 border-t border-zinc-800 grid grid-cols-2 lg:grid-cols-4 gap-6 tabular-nums">
            <div>
              <div className="text-xs text-zinc-400">Average Shortlist</div>
              <div className="text-2xl sm:text-3xl font-bold text-white mt-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                11 Days
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-400">Delivery Centers</div>
              <div className="text-2xl sm:text-3xl font-bold text-white mt-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                4 Countries
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-400">Payroll Compliance</div>
              <div className="text-2xl sm:text-3xl font-bold text-amber-400 mt-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                99.8%
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-400">Client Rating</div>
              <div className="text-2xl sm:text-3xl font-bold text-white mt-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                5.00 / 5
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Numbered Editorial Service Chapters */}
      <section id="v3-practices" className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium text-amber-400 mb-2">Core Offerings</p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Four Integrated Practice Pillars
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Select any chapter to inspect scope, technical deliverables, and measured client outcomes.
          </p>
        </div>

        <div className="divide-y divide-zinc-800 border-y border-zinc-800">
          {V5_SERVICES.map((service) => {
            const isOpen = expandedService === service.id;
            return (
              <div key={service.id} className="py-6">
                <button
                  type="button"
                  onClick={() => setExpandedService(service.id)}
                  className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-sm font-mono text-amber-400">{service.number}.</span>
                    <span
                      className="text-xl sm:text-2xl font-bold text-white"
                      style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                    >
                      {service.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-zinc-400">
                    <span>{service.category}</span>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-90 text-amber-400' : ''}`} />
                  </div>
                </button>

                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
                  >
                    <div className="lg:col-span-7 bg-[#111114] border border-zinc-800 rounded-xl p-6 flex flex-col justify-between">
                      <div>
                        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{service.fullDesc}</p>
                        <div className="mt-5 grid grid-cols-2 gap-3">
                          {service.capabilities.map((cap) => (
                            <div key={cap} className="flex items-center gap-2 text-xs sm:text-sm text-zinc-200">
                              <Check className="w-4 h-4 text-amber-400 shrink-0" />
                              <span>{cap}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-6 pt-5 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                        <span className="text-xs font-mono text-amber-400">{service.outcomeMetric}</span>
                        <button
                          type="button"
                          onClick={() => onOpenBooking({ service: service.title })}
                          className="px-4 py-2 rounded-lg bg-amber-500 text-zinc-950 text-xs font-semibold hover:bg-amber-400 transition-colors"
                        >
                          Engage {service.title.split(' ')[0]}
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <div className="h-full min-h-[210px] rounded-xl overflow-hidden border border-zinc-800">
                        <SafeImage
                          src={service.image}
                          alt={service.title}
                          titleFallback={service.title}
                          dark
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Velocity Simulator + Core Values */}
      <section id="v3-velocity" className="bg-[#111114] border-y border-zinc-800 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-amber-400 mb-2">Operational Leverage</p>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Measure Hiring Velocity &amp; Engineering Hours Saved
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
                Slide to match your annual technical hiring plan and compare V5 Tech&apos;s architect-screened RPO pipeline against unassisted recruiting.
              </p>

              <div className="mt-8 space-y-4">
                {V5_CORE_VALUES.map((val) => (
                  <div key={val.number} className="flex items-start gap-4">
                    <span className="text-xs font-mono text-amber-400 pt-1">{val.number}</span>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{val.title}</h3>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">{val.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#09090B] border border-zinc-800 rounded-xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-zinc-400">Planned Technical Hires</span>
                <span className="text-lg font-bold font-mono text-amber-400 tabular-nums">{hireCount} Engineers</span>
              </div>
              <input
                type="range"
                min={5}
                max={50}
                value={hireCount}
                onChange={(e) => setHireCount(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer mb-6"
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
                <div className="p-4 rounded-lg bg-[#111114] border border-zinc-800">
                  <div className="text-xs text-zinc-400">Traditional Cycle</div>
                  <div className="text-xl font-bold font-mono text-zinc-300 mt-1">{traditionalDays} Days</div>
                </div>
                <div className="p-4 rounded-lg bg-[#111114] border border-amber-500/40">
                  <div className="text-xs text-amber-400">V5 Tech Pipeline</div>
                  <div className="text-xl font-bold font-mono text-white mt-1">{v5Days} Days</div>
                </div>
                <div className="p-4 rounded-lg bg-[#111114] border border-zinc-800">
                  <div className="text-xs text-zinc-400">Mgr Hours Saved</div>
                  <div className="text-xl font-bold font-mono text-emerald-400 mt-1">{estimatedHoursSaved} hrs</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    service: 'RPO Services',
                    scope: `Velocity model for ${hireCount} technical hires`,
                  })
                }
                className="mt-6 w-full py-3 rounded-lg bg-amber-500 text-zinc-950 text-sm font-semibold hover:bg-amber-400 transition-colors"
              >
                Request Custom RPO Benchmark
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials & Insights */}
      <section id="v3-insights" className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {V5_TESTIMONIALS.map((t) => (
            <div key={t.name} className="p-6 rounded-xl bg-[#111114] border border-zinc-800 flex flex-col justify-between">
              <p className="text-sm text-zinc-300 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-5 pt-4 border-t border-zinc-800">
                <div className="text-sm font-semibold text-white">{t.name}</div>
                <div className="text-xs text-zinc-400 mt-0.5">
                  {t.role} · {t.company}
                </div>
                <div className="text-xs font-mono text-amber-400 mt-2">{t.outcome}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-zinc-800">
          <h2 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
            Research &amp; Briefings
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {V5_INSIGHTS.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => onOpenInsight(post)}
                className="text-left p-5 rounded-xl bg-[#111114] border border-zinc-800 hover:border-amber-500/60 transition-colors"
              >
                <div className="text-xs text-zinc-400 mb-2">
                  <span className="text-amber-400">{post.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{post.date}</span>
                </div>
                <div className="text-sm font-semibold text-white leading-snug">{post.title}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Global Hubs & Quick Dark-Surface Contact Form */}
      <section id="v3-hubs" className="max-w-6xl mx-auto px-6 pb-16">
        <div id="v3-contact" className="rounded-2xl bg-[#111114] border border-zinc-800 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {V5_OFFICES.map((office) => (
              <div key={office.id} className="p-4 rounded-xl bg-[#09090B] border border-zinc-800/80">
                <div className="flex items-center gap-2 text-xs font-medium text-amber-400">
                  <Globe className="w-3.5 h-3.5" />
                  <span>{office.country}</span>
                </div>
                <div className="text-base font-bold text-white mt-1">{office.city}</div>
                <p className="text-xs text-zinc-400 mt-1.5 flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-zinc-500" />
                  <span>{office.address}</span>
                </p>
                <p className="text-xs font-mono text-zinc-300 mt-2 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-zinc-500" />
                  <span>{office.phone}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-white" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
              Direct Advisory Dispatch
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 mb-5">
              Send your email and priority requirement to reach our Sterling VA or Hyderabad leads.
            </p>

            {contactSent ? (
              <div className="p-5 rounded-xl bg-zinc-900 border border-amber-500/50 text-sm text-zinc-200">
                Received. A V5 Tech partner will respond to <span className="font-semibold text-white">{contactEmail}</span> within 1 business day.
              </div>
            ) : (
              <form onSubmit={handleQuickIntake} className="space-y-3" noValidate>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="Work email (e.g. alex@enterprise.com)"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090B] border border-zinc-800 text-sm text-white outline-none focus:border-amber-500"
                />
                <textarea
                  rows={3}
                  value={contactNote}
                  onChange={(e) => setContactNote(e.target.value)}
                  placeholder="IT consulting, staffing, RPO, or payroll brief..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090B] border border-zinc-800 text-sm text-white outline-none focus:border-amber-500 resize-none"
                />
                {contactErr && <p className="text-xs text-rose-400">{contactErr}</p>}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-amber-500 text-zinc-950 text-sm font-semibold hover:bg-amber-400 transition-colors"
                >
                  Send Brief to V5 Tech
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="max-w-6xl mx-auto px-6 pt-6 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
        <span>V5 Tech Innovations · info@v5tech.ai</span>
        <span>All Rights Reserved by V5 Tech Innovations © 2026</span>
      </footer>
    </div>
  );
};
