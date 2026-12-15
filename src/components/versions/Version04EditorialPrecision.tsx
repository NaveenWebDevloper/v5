import React, { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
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

export const Version04EditorialPrecision: React.FC<VersionProps> = ({ onOpenBooking, onOpenInsight }) => {
  const [practiceFilter, setPracticeFilter] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['all', 'Technology Strategy', 'Technical Talent', 'Recruitment Operations', 'Workforce Compliance'];

  const visibleServices =
    practiceFilter === 'all' ? V5_SERVICES : V5_SERVICES.filter((s) => s.category === practiceFilter);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div
      className="min-h-screen bg-[#F4F5F7] text-[#0F172A] pb-24"
      style={{ fontFamily: "'Public Sans', sans-serif" }}
    >
      {/* Top Bar Contract: 3 zones */}
      <header className="sticky top-0 z-30 bg-[#F4F5F7]/95 backdrop-blur-md border-b border-slate-300/80">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#v4-top"
            className="text-xl font-semibold tracking-tight text-slate-950 whitespace-nowrap shrink-0"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            V5 Tech
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#v4-mission" className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0">
              Advisory
            </a>
            <a href="#v4-practices" className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0">
              Practices
            </a>
            <a href="#v4-clients" className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0">
              Clients
            </a>
            <a href="#v4-journal" className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0">
              Journal
            </a>
            <a href="#v4-directory" className="hover:text-slate-950 transition-colors whitespace-nowrap shrink-0">
              Offices
            </a>
          </nav>

          <button
            type="button"
            onClick={() => onOpenBooking({ service: 'IT Consulting & AI Transformation' })}
            className="px-4 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            Request Briefing
          </button>
        </div>
      </header>

      {/* Editorial Asymmetric Hero */}
      <section id="v4-top" className="border-b border-slate-300/80 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#0284C7] tracking-wide mb-3">
                V5 Tech Innovations · Global Consulting &amp; Workforce Partner
              </p>
              <h1
                className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-slate-950"
                style={{ fontFamily: "'Fraunces', serif", textWrap: 'balance' }}
              >
                Precision IT Consulting &amp; Global Workforce Architecture.
              </h1>
              <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-lg">
                We partner with enterprise leadership to modernize core software systems, deploy specialized engineering talent, and administer compliant multi-country payroll.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onOpenBooking({ service: 'IT Consulting & AI Transformation' })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0284C7] text-white text-sm font-medium hover:bg-sky-700 transition-colors"
              >
                <span>Schedule Discovery Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-500">US · IN · UK · AU</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-lg overflow-hidden border border-slate-200">
              <SafeImage
                src={V5TECH_ASSETS.heroStudio}
                alt="Modern glass consulting and engineering conference studio"
                titleFallback="V5 Tech Innovations Studio"
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hairline-Divided Mission, Vision & Core Values */}
      <section id="v4-mission" className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-300/80">
          <div className="lg:col-span-5">
            <h2
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Mission &amp; Vision
            </h2>
          </div>
          <div className="lg:col-span-7 text-base text-slate-700 leading-relaxed space-y-3">
            <p>
              Our mission is to provide innovative, efficient, and reliable solutions that empower our clients to achieve their business objectives across evolving technology landscapes.
            </p>
            <p className="text-slate-600">
              We envision a future where enterprise technology and specialized human talent converge seamlessly across borders.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-300/80 pt-10">
          {V5_CORE_VALUES.map((val) => (
            <div key={val.number} className="py-4 md:py-0 md:px-6 first:pl-0 last:pr-0">
              <div className="text-xs font-mono text-[#0284C7] mb-2">{val.number}</div>
              <h3 className="text-xl font-semibold text-slate-950" style={{ fontFamily: "'Fraunces', serif" }}>
                {val.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Practice & Capability Matrix */}
      <section id="v4-practices" className="bg-white border-y border-slate-300/80 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium text-[#0284C7] mb-2">Practice Matrix</p>
              <h2
                className="text-3xl font-semibold tracking-tight text-slate-950"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                Core Consulting &amp; Talent Capabilities
              </h2>
            </div>

            <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setPracticeFilter(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    practiceFilter === cat
                      ? 'bg-white text-slate-950 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {cat === 'all' ? 'All Practices' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleServices.map((service) => (
              <div
                key={service.id}
                className="rounded-lg border border-slate-200 bg-[#F4F5F7]/50 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] rounded-md overflow-hidden border border-slate-200 mb-5 bg-white">
                    <SafeImage
                      src={service.image}
                      alt={service.title}
                      titleFallback={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-xs text-slate-500 mb-1.5">
                    <span className="font-mono text-[#0284C7]">{service.number}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{service.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{service.timeline}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-950" style={{ fontFamily: "'Fraunces', serif" }}>
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{service.fullDesc}</p>

                  <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-2 gap-2 text-xs text-slate-700">
                    {service.capabilities.map((cap) => (
                      <div key={cap} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-slate-600">{service.outcomeMetric}</span>
                  <button
                    type="button"
                    onClick={() => onOpenBooking({ service: service.title })}
                    className="text-xs font-semibold text-[#0284C7] hover:underline whitespace-nowrap shrink-0"
                  >
                    Request Scope →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Endorsements & Insights Journal */}
      <section id="v4-clients" className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-14 border-b border-slate-300/80">
          {V5_TESTIMONIALS.map((t) => (
            <div key={t.name} className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between">
              <p className="text-sm text-slate-700 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="text-sm font-semibold text-slate-950">{t.name}</div>
                <div className="text-xs text-slate-500">
                  {t.role} · {t.company}
                </div>
                <div className="text-xs font-mono text-[#0284C7] mt-1.5">{t.outcome}</div>
              </div>
            </div>
          ))}
        </div>

        <div id="v4-journal" className="pt-14">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="text-2xl font-semibold text-slate-950" style={{ fontFamily: "'Fraunces', serif" }}>
              Recruiting &amp; Operations Journal
            </h2>
            <span className="text-xs text-slate-500">Select an article to read</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {V5_INSIGHTS.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => onOpenInsight(post)}
                className="text-left bg-white border border-slate-200 rounded-lg p-5 hover:border-[#0284C7] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-slate-500 mb-2">
                    <span className="text-[#0284C7] font-medium">{post.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-950 leading-snug">{post.title}</h3>
                </div>
                <div className="mt-4 text-xs font-medium text-[#0284C7]">Read Article →</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Global Office Directory with One-Click Copy */}
      <section id="v4-directory" className="bg-white border-t border-slate-300/80 py-14">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl font-semibold text-slate-950" style={{ fontFamily: "'Fraunces', serif" }}>
              Global Offices &amp; Direct Contacts
            </h2>
            <button
              type="button"
              onClick={() => handleCopy('email', 'info@v5tech.ai')}
              className="inline-flex items-center gap-2 text-xs font-mono text-slate-700 hover:text-[#0284C7]"
            >
              {copiedId === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedId === 'email' ? 'Copied info@v5tech.ai' : 'info@v5tech.ai'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {V5_OFFICES.map((office) => (
              <div key={office.id} className="p-4 rounded-lg border border-slate-200 bg-[#F4F5F7]/60">
                <div className="text-xs font-medium text-[#0284C7]">{office.region}</div>
                <div className="text-base font-semibold text-slate-950 mt-0.5">{office.city}</div>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{office.address}</p>
                <button
                  type="button"
                  onClick={() => handleCopy(office.id, office.phone)}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono text-slate-800 hover:text-[#0284C7]"
                >
                  {copiedId === office.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                  )}
                  <span>{copiedId === office.id ? 'Copied' : office.phone}</span>
                </button>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <span className="font-semibold text-slate-900">V5 Tech Innovations</span>
            <span>All Rights Reserved by V5 Tech Innovations © 2026</span>
          </div>
        </div>
      </section>
    </div>
  );
};
