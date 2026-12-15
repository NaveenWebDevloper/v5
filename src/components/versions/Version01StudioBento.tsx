import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Calendar,
  ChevronDown,
  Code2,
  Cpu,
  Globe2,
  ShieldCheck,
  Sparkles,
  Users,
  Check,
  MessageSquare,
} from 'lucide-react';
import {
  V5TECH_ASSETS,
  V5_SERVICES,
  V5_CHALLENGES,
  V5_CORE_VALUES,
  V5_TESTIMONIALS,
  V5_COMPARISON_ROWS,
  V5_FAQS,
  V5_OFFICES,
  V5_INSIGHTS,
  V5Insight,
} from '../../data/v5techData';
import { SafeImage } from '../SafeImage';

interface VersionProps {
  onOpenBooking: (opts?: { service?: string; date?: string; scope?: string }) => void;
  onOpenInsight: (insight: V5Insight) => void;
}

const BOOKING_DAYS = [
  { day: 'MON', num: '12', label: 'Mon, May 12 · 11:00 AM EST' },
  { day: 'TUE', num: '13', label: 'Tue, May 13 · 10:00 AM EST' },
  { day: 'WED', num: '14', label: 'Wed, May 14 · 02:30 PM EST' },
  { day: 'THU', num: '15', label: 'Thu, May 15 · 04:00 PM EST' },
];

const SHOWCASE_SLIDES = [
  {
    title: 'Cloud & AI Architecture Modernization',
    meta: 'IT Consulting · 42% Faster Delivery',
    image: V5TECH_ASSETS.cloudInfra,
  },
  {
    title: 'Global Engineering Squads',
    meta: 'Staffing Solutions · 11-Day Shortlist',
    image: V5TECH_ASSETS.globalTeam,
  },
  {
    title: 'Enterprise RPO & Pipeline Analytics',
    meta: 'RPO Services · 38% Lower Hiring Cost',
    image: V5TECH_ASSETS.heroStudio,
  },
  {
    title: 'Multi-Country Workforce & Payroll Hub',
    meta: 'Payroll Services · 99.8% Compliance',
    image: V5TECH_ASSETS.fintechCase,
  },
];

export const Version01StudioBento: React.FC<VersionProps> = ({ onOpenBooking, onOpenInsight }) => {
  const [challengeFilter, setChallengeFilter] = useState<'all' | 'Challenge' | 'Solution'>('all');
  const [activeStep, setActiveStep] = useState<number>(0);
  const [selectedDay, setSelectedDay] = useState(BOOKING_DAYS[1]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeServiceTab, setActiveServiceTab] = useState(V5_SERVICES[0].id);

  const filteredChallenges =
    challengeFilter === 'all'
      ? V5_CHALLENGES
      : V5_CHALLENGES.filter((c) => c.type === challengeFilter);

  const stepConversations = [
    {
      client: 'We need to modernize our cloud platform and onboard 8 senior AI & full-stack engineers.',
      v5: 'Got it. Should we scope a 12-week transformation sprint alongside US & India contract-to-hire talent?',
    },
    {
      client: 'Yes — we want a unified architecture roadmap and technically vetted shortlists within two weeks.',
      v5: 'Prepared. Our Sterling & Hyderabad leads mapped a 3-milestone delivery plan and 14 pre-screened engineers.',
    },
    {
      client: 'Let’s kick off payroll onboarding and sprint one next Monday.',
      v5: 'All multi-region compliance, RPO workflows, and sprint rituals are active. Weekly demos start Friday.',
    },
  ];

  const steps = [
    {
      num: 'Step 1',
      title: 'Share Your Vision & Gaps',
      desc: 'Walk us through your roadmap, technical bottlenecks, or hiring targets in a focused 30-minute consultation.',
    },
    {
      num: 'Step 2',
      title: 'Align Architecture & Talent',
      desc: 'We co-design the IT delivery blueprint or RPO talent mapping strategy—you approve milestones before launch.',
    },
    {
      num: 'Step 3',
      title: 'Launch, Staff & Scale Globally',
      desc: 'Our engineers and recruiters execute with weekly updates, backed by compliant payroll across US, UK, India & AU.',
    },
  ];

  const selectedService = V5_SERVICES.find((s) => s.id === activeServiceTab) || V5_SERVICES[0];

  return (
    <div
      className="min-h-screen bg-[#FAFAFB] text-[#0F172A] pb-24"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#FAFAFB]/90 backdrop-blur-md border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#v1-top"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            V5 Tech
          </a>

          <nav className="hidden md:flex items-center gap-6 px-5 py-2 rounded-full bg-white border border-slate-200/80 shadow-xs text-sm font-medium text-slate-600">
            <a href="#v1-challenges" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Solutions
            </a>
            <a href="#v1-services" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Services
            </a>
            <a href="#v1-process" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              How It Works
            </a>
            <a href="#v1-compare" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Compare
            </a>
            <a href="#v1-faqs" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              FAQs
            </a>
          </nav>

          <button
            type="button"
            onClick={() => onOpenBooking({ service: 'IT Consulting & AI Transformation' })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Book a Call</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="v1-top" className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="max-w-6xl mx-auto px-6 relative">
          {/* Flanked Floating Quote Cards (Desktop lg+) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="hidden xl:block absolute left-0 top-12 w-60 -rotate-3 bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm"
          >
            <p className="text-xs leading-relaxed text-slate-600">
              &ldquo;{V5_TESTIMONIALS[0].quote.slice(0, 118)}...&rdquo;
            </p>
            <div className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] font-semibold text-slate-900">
              {V5_TESTIMONIALS[0].name} · {V5_TESTIMONIALS[0].company}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="hidden xl:block absolute right-0 top-12 w-60 rotate-3 bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm"
          >
            <p className="text-xs leading-relaxed text-slate-600">
              &ldquo;{V5_TESTIMONIALS[1].quote.slice(0, 118)}...&rdquo;
            </p>
            <div className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] font-semibold text-slate-900">
              {V5_TESTIMONIALS[1].name} · {V5_TESTIMONIALS[1].company}
            </div>
          </motion.div>

          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xs font-medium tracking-wide text-blue-600 mb-4">
              IT Consulting · Global Staffing · RPO · Payroll Operations
            </p>

            <h1
              className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08] text-slate-950"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
            >
              Technology &amp; Talent{' '}
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-blue-50 border border-blue-200/80 text-blue-600 align-middle mx-1">
                <Cpu className="w-5 h-5" />
              </span>{' '}
              Engineering Your{' '}
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900 text-white align-middle mx-1">
                <Globe2 className="w-5 h-5" />
              </span>{' '}
              Enterprise Growth
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto">
              V5 Tech Innovations helps ambitious organizations modernize digital infrastructure and assemble high-performing technical teams across the USA, India, UK, and Australia.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onOpenBooking({ service: 'IT Consulting & AI Transformation' })}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm"
              >
                <span>Schedule a 30-Min Call</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="#v1-services"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-slate-200 text-slate-800 text-sm font-medium hover:border-slate-300 transition-colors"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3 text-xs text-slate-500 tabular-nums">
              <span className="font-semibold text-slate-900">5.00 Client Rating</span>
              <span aria-hidden="true">·</span>
              <span>4 Global Delivery Offices</span>
              <span aria-hidden="true">·</span>
              <span>11-Day Average Talent Shortlist</span>
            </div>
          </div>
        </div>

        {/* Continuous Horizontal Showcase Marquee */}
        <div className="mt-14 overflow-hidden">
          <div className="animate-marquee flex gap-5 px-4">
            {[...SHOWCASE_SLIDES, ...SHOWCASE_SLIDES].map((slide, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onOpenBooking({ service: slide.title })}
                className="group w-80 sm:w-96 shrink-0 bg-white border border-slate-200/90 rounded-2xl p-3 text-left hover:border-blue-300 transition-colors"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                  <SafeImage
                    src={slide.image}
                    alt={slide.title}
                    titleFallback={slide.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="pt-3 px-1">
                  <p className="text-[11px] font-medium text-blue-600">{slide.meta}</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5 truncate">{slide.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Dashed Frame: Challenges Modern Businesses Face */}
      <section id="v1-challenges" className="max-w-6xl mx-auto px-6">
        <div className="border-x border-t border-dashed border-slate-300/80 px-6 sm:px-10 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-blue-600 mb-2">Business Bottlenecks &amp; Execution</p>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", textWrap: 'balance' }}
              >
                The Challenges Modern Enterprises Face
              </h2>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
              {(['all', 'Challenge', 'Solution'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setChallengeFilter(tab)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    challengeFilter === tab
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab === 'all' ? 'All Areas' : `${tab}s`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredChallenges.map((item, idx) => (
              <div
                key={item.title}
                className="bg-white border border-slate-200/90 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="h-32 rounded-xl bg-slate-50 border border-slate-200/70 mb-4 p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>0{idx + 1}</span>
                      <span>V5 TECH MODEL</span>
                    </div>
                    <div className="text-xs font-medium text-slate-700 leading-snug">
                      {item.resolution}
                    </div>
                  </div>
                  <div className="text-xs font-medium text-slate-500 mb-1">
                    <span className={item.type === 'Challenge' ? 'text-rose-600' : 'text-emerald-700'}>
                      {item.type}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>Enterprise Operations</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashed Frame: Core Values & Why V5 Tech */}
      <section className="max-w-6xl mx-auto px-6">
        <div className="border-x border-t border-dashed border-slate-300/80 px-6 sm:px-10 py-16 bg-white/60">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Built on Integrity, Innovation &amp; Collaboration
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Our mission is to empower organizations with reliable technology architecture and vetted talent where strategy and execution converge.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-dashed border-slate-300/80 divide-y md:divide-y-0 md:divide-x divide-dashed divide-slate-300/80">
            {V5_CORE_VALUES.map((val, i) => {
              const Icon = i === 0 ? ShieldCheck : i === 1 ? Sparkles : Users;
              return (
                <div key={val.number} className="p-6 sm:p-8 text-center">
                  <div className="mx-auto w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-mono text-slate-400 mb-1">{val.number}</p>
                  <h3 className="text-lg font-semibold text-slate-900">{val.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onOpenBooking({ service: 'Global Staffing Solutions' })}
              className="px-6 py-3 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
            >
              Reserve Your Discovery Slot
            </button>
          </div>
        </div>
      </section>

      {/* Dashed Frame: Interactive 3-Step Chat & Calendar Intake (CodeDale signature) */}
      <section id="v1-process" className="max-w-6xl mx-auto px-6">
        <div className="border-x border-t border-dashed border-slate-300/80 px-6 sm:px-10 py-16">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              How to Get Started with V5 Tech
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Replace fragmented recruiting and slow vendor onboarding with a direct three-step partnership.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Interactive Chat + Discovery Calendar Visual */}
            <div className="lg:col-span-6 rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-blue-100/80 via-slate-50 to-indigo-100/70 border border-blue-200/70 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200/60 max-w-sm">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 mb-1">
                    <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 inline-flex items-center justify-center text-[10px]">
                      CL
                    </span>
                    Your Enterprise Team
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {stepConversations[activeStep].client}
                  </p>
                </div>

                <div className="bg-blue-600 text-white rounded-2xl p-4 shadow-sm max-w-sm ml-auto">
                  <div className="flex items-center gap-2 text-xs font-semibold mb-1">
                    <MessageSquare className="w-3.5 h-3.5" />
                    V5 Tech Advisory
                  </div>
                  <p className="text-xs sm:text-sm text-blue-50 leading-relaxed">
                    {stepConversations[activeStep].v5}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">Free discovery call</div>
                      <div className="text-xs text-slate-500">30 minutes · Direct Advisor</div>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-emerald-700">Available</span>
                </div>

                <div className="grid grid-cols-4 gap-2 mb-3">
                  {BOOKING_DAYS.map((d) => {
                    const isSelected = selectedDay.num === d.num;
                    return (
                      <button
                        key={d.num}
                        type="button"
                        onClick={() => setSelectedDay(d)}
                        className={`py-2.5 rounded-xl border text-center transition-all ${
                          isSelected
                            ? 'bg-slate-900 border-slate-900 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <div className="text-[10px] font-medium opacity-75">{d.day}</div>
                        <div className="text-base font-semibold tabular-nums">{d.num}</div>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBooking({ date: selectedDay.label })}
                  className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-medium hover:bg-slate-800 transition-colors"
                >
                  Book Discovery Call ({selectedDay.day} {selectedDay.num})
                </button>
              </div>
            </div>

            {/* Interactive 3-Step Selector */}
            <div className="lg:col-span-6 flex flex-col justify-center gap-4">
              {steps.map((step, idx) => {
                const active = activeStep === idx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`text-left p-6 rounded-2xl transition-all border ${
                      active
                        ? 'bg-white border-slate-200 shadow-sm'
                        : 'bg-transparent border-transparent hover:bg-white/60'
                    }`}
                  >
                    <div className="text-sm font-semibold text-blue-600 mb-1">{step.num}</div>
                    <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{step.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Dashed Frame: 4 Core Services Interactive Showcase */}
      <section id="v1-services" className="max-w-6xl mx-auto px-6">
        <div className="border-x border-t border-dashed border-slate-300/80 px-6 sm:px-10 py-16 bg-white">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium text-blue-600 mb-2">Practice Areas</p>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Solutions Tailored for Your Growth
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-xl">
              {V5_SERVICES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveServiceTab(s.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeServiceTab === s.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {s.title.split(' & ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-2xl border border-slate-200 p-6 sm:p-8 bg-[#FAFAFB]">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="text-xs font-medium text-slate-500 mb-2">
                  <span>{selectedService.number}. {selectedService.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{selectedService.timeline}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                  {selectedService.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {selectedService.fullDesc}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {selectedService.capabilities.map((cap) => (
                    <div key={cap} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-800">
                      <Check className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500">Measured Outcome</div>
                  <div className="text-sm font-semibold text-slate-900">{selectedService.outcomeMetric}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBooking({ service: selectedService.title })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs sm:text-sm font-medium hover:bg-slate-800 transition-colors"
                >
                  Get Started
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-white">
                <SafeImage
                  src={selectedService.image}
                  alt={selectedService.title}
                  titleFallback={selectedService.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Matrix (CodeDale-style) */}
      <section id="v1-compare" className="max-w-6xl mx-auto px-6">
        <div className="border-x border-t border-dashed border-slate-300/80 px-6 sm:px-10 py-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              What Makes V5 Tech Different
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Compare unified IT consulting and global staffing against conventional hiring paths.
            </p>
          </div>

          <div className="overflow-x-auto bg-white border border-slate-200 rounded-2xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70">
                  <th className="py-4 px-5 font-semibold text-slate-600">Capability</th>
                  <th className="py-4 px-5 font-bold text-blue-600">V5 Tech Innovations</th>
                  <th className="py-4 px-5 font-semibold text-slate-600">In-House Only</th>
                  <th className="py-4 px-5 font-semibold text-slate-600">Legacy Agencies</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                {V5_COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <td className="py-4 px-5 font-medium text-slate-900">{row.dimension}</td>
                    <td className="py-4 px-5 font-semibold text-slate-900 bg-blue-50/40">{row.v5}</td>
                    <td className="py-4 px-5 text-slate-600">{row.inHouse}</td>
                    <td className="py-4 px-5 text-slate-500">{row.legacy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Insights + FAQs */}
      <section id="v1-faqs" className="max-w-6xl mx-auto px-6">
        <div className="border border-dashed border-slate-300/80 px-6 sm:px-10 py-16 bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 mb-6"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {V5_FAQS.map((faq, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div key={faq.q} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 text-left font-medium text-slate-900 text-sm sm:text-base"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {open && <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{faq.a}</p>}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 mb-6"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Recruiting &amp; Tech Insights
              </h2>
              <div className="space-y-3">
                {V5_INSIGHTS.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => onOpenInsight(post)}
                    className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="text-xs text-slate-500 mb-1">
                      <span className="text-blue-600 font-medium">{post.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{post.date}</span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900">{post.title}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Footer */}
      <footer className="max-w-6xl mx-auto px-6 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-10 border-b border-slate-200">
          {V5_OFFICES.map((office) => (
            <div key={office.id}>
              <div className="text-xs font-semibold text-blue-600 mb-1">{office.region}</div>
              <div className="text-sm font-semibold text-slate-900">{office.city}</div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{office.address}</p>
              <p className="text-xs font-mono text-slate-700 mt-1.5">{office.phone}</p>
            </div>
          ))}
        </div>
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <Code2 className="w-4 h-4 text-blue-600" />
            <span>V5 Tech Innovations · info@v5tech.ai</span>
          </div>
          <span>All Rights Reserved by V5 Tech Innovations © 2026</span>
        </div>
      </footer>
    </div>
  );
};
