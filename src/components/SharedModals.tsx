import React, { useState, useEffect } from 'react';
import { X, Check, Copy, ArrowRight, Calendar, MapPin, Clock } from 'lucide-react';
import { DesignSystemSpec, V5Insight, V5_OFFICES } from '../data/v5techData';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  dark?: boolean;
  defaultService?: string;
  defaultDate?: string;
  defaultScopeNote?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  dark = false,
  defaultService = 'IT Consulting & AI Transformation',
  defaultDate = 'Tue, May 13 · 10:00 AM EST',
  defaultScopeNote = '',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(defaultService);
  const [region, setRegion] = useState('USA (Sterling, VA)');
  const [slot, setSlot] = useState(defaultDate);
  const [notes, setNotes] = useState(defaultScopeNote);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setService(defaultService);
  }, [defaultService]);

  useEffect(() => {
    setSlot(defaultDate);
  }, [defaultDate]);

  useEffect(() => {
    setNotes(defaultScopeNote);
  }, [defaultScopeNote]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid business email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
    >
      <div
        className={`relative w-full max-w-lg rounded-2xl border p-6 sm:p-8 shadow-2xl transition-all ${
          dark
            ? 'bg-zinc-900 border-zinc-800 text-zinc-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close consultation modal"
          className={`absolute top-5 right-5 p-2 rounded-lg transition-colors ${
            dark ? 'text-zinc-400 hover:bg-zinc-800 hover:text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div
              className={`mx-auto w-12 h-12 rounded-xl flex items-center justify-center ${
                dark ? 'bg-amber-500/15 text-amber-400' : 'bg-blue-50 text-blue-600'
              }`}
            >
              <Check className="w-6 h-6" />
            </div>
            <h3 id="consultation-modal-title" className="text-2xl font-semibold tracking-tight">
              Consultation Scheduled
            </h3>
            <p className={`text-sm leading-relaxed max-w-sm mx-auto ${dark ? 'text-zinc-400' : 'text-slate-600'}`}>
              Thank you, <span className="font-medium">{name}</span>. Our {region} advisory lead will confirm your{' '}
              <span className="font-medium">{service}</span> briefing for <span className="font-medium">{slot}</span> at{' '}
              <span className="font-medium">{email}</span>.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={resetAndClose}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  dark ? 'bg-amber-500 text-zinc-950 hover:bg-amber-400' : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                Return to Page
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6 pr-8">
              <p className={`text-xs font-medium tracking-wide uppercase mb-1.5 ${dark ? 'text-amber-400' : 'text-blue-600'}`}>
                V5 Tech Innovations · Advisory &amp; Talent
              </p>
              <h3 id="consultation-modal-title" className="text-2xl font-semibold tracking-tight">
                Schedule a 30-Minute Discovery Call
              </h3>
              <p className={`text-sm mt-1.5 ${dark ? 'text-zinc-400' : 'text-slate-600'}`}>
                Connect directly with our senior solutions architects and staffing leads.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-zinc-300' : 'text-slate-700'}`}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Patel"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                      dark
                        ? 'bg-zinc-950 border-zinc-800 text-white focus:border-amber-500'
                        : 'bg-white border-slate-300 text-slate-900 focus:border-blue-600'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-zinc-300' : 'text-slate-700'}`}>
                    Work Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@company.com"
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                      dark
                        ? 'bg-zinc-950 border-zinc-800 text-white focus:border-amber-500'
                        : 'bg-white border-slate-300 text-slate-900 focus:border-blue-600'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-zinc-300' : 'text-slate-700'}`}>
                    Practice Area
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                      dark
                        ? 'bg-zinc-950 border-zinc-800 text-white focus:border-amber-500'
                        : 'bg-white border-slate-300 text-slate-900 focus:border-blue-600'
                    }`}
                  >
                    <option>IT Consulting &amp; AI Transformation</option>
                    <option>Global Staffing Solutions</option>
                    <option>RPO Services</option>
                    <option>Global Payroll Services</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-zinc-300' : 'text-slate-700'}`}>
                    Preferred Hub
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                      dark
                        ? 'bg-zinc-950 border-zinc-800 text-white focus:border-amber-500'
                        : 'bg-white border-slate-300 text-slate-900 focus:border-blue-600'
                    }`}
                  >
                    {V5_OFFICES.map((o) => (
                      <option key={o.id} value={`${o.country} (${o.city})`}>
                        {o.country} ({o.city})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-zinc-300' : 'text-slate-700'}`}>
                    Company
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Systems Inc."
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                      dark
                        ? 'bg-zinc-950 border-zinc-800 text-white focus:border-amber-500'
                        : 'bg-white border-slate-300 text-slate-900 focus:border-blue-600'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-zinc-300' : 'text-slate-700'}`}>
                    Preferred Slot
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
                        dark
                          ? 'bg-zinc-950 border-zinc-800 text-white focus:border-amber-500'
                          : 'bg-white border-slate-300 text-slate-900 focus:border-blue-600'
                      }`}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-zinc-300' : 'text-slate-700'}`}>
                  Project or Hiring Scope (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share role counts, cloud stack, or target launch date..."
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors resize-none ${
                    dark
                      ? 'bg-zinc-950 border-zinc-800 text-white focus:border-amber-500'
                      : 'bg-white border-slate-300 text-slate-900 focus:border-blue-600'
                  }`}
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-rose-500" role="alert">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between gap-4 pt-2">
                <span className={`text-xs flex items-center gap-1.5 ${dark ? 'text-zinc-400' : 'text-slate-500'}`}>
                  <Calendar className="w-3.5 h-3.5" />
                  30 min · Direct advisor session
                </span>
                <button
                  type="submit"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    dark ? 'bg-amber-500 text-zinc-950 hover:bg-amber-400' : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  Confirm Discovery Call
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

interface InsightReaderModalProps {
  insight: V5Insight | null;
  onClose: () => void;
  dark?: boolean;
  onBookCall: (topic: string) => void;
}

export const InsightReaderModal: React.FC<InsightReaderModalProps> = ({
  insight,
  onClose,
  dark = false,
  onBookCall,
}) => {
  if (!insight) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="insight-modal-title"
    >
      <div
        className={`relative w-full max-w-2xl rounded-2xl border p-6 sm:p-10 shadow-2xl ${
          dark ? 'bg-zinc-900 border-zinc-800 text-zinc-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article reader"
          className={`absolute top-5 right-5 p-2 rounded-lg transition-colors ${
            dark ? 'text-zinc-400 hover:bg-zinc-800 hover:text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        <div className={`flex items-center gap-2 text-xs mb-3 ${dark ? 'text-zinc-400' : 'text-slate-500'}`}>
          <span className={dark ? 'text-amber-400 font-medium' : 'text-blue-600 font-medium'}>{insight.category}</span>
          <span aria-hidden="true">·</span>
          <span>{insight.date}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {insight.readTime}
          </span>
        </div>

        <h3 id="insight-modal-title" className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug mb-4">
          {insight.title}
        </h3>
        <p className={`text-base font-medium mb-6 ${dark ? 'text-zinc-300' : 'text-slate-700'}`}>{insight.summary}</p>

        <div className={`space-y-4 text-sm sm:text-base leading-relaxed border-t pt-6 ${dark ? 'border-zinc-800 text-zinc-300' : 'border-slate-200 text-slate-600'}`}>
          {insight.body.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className={`mt-8 pt-6 border-t flex flex-wrap items-center justify-between gap-4 ${dark ? 'border-zinc-800' : 'border-slate-200'}`}>
          <div className={`text-xs flex items-center gap-1.5 ${dark ? 'text-zinc-400' : 'text-slate-500'}`}>
            <MapPin className="w-3.5 h-3.5" />
            Published by V5 Tech Research · Sterling, VA &amp; Hyderabad
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookCall('RPO Services');
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              dark ? 'bg-amber-500 text-zinc-950 hover:bg-amber-400' : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            Discuss This Strategy
          </button>
        </div>
      </div>
    </div>
  );
};

interface DesignSystemDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeSpec: DesignSystemSpec;
  allSpecs: DesignSystemSpec[];
  onSelectVersion: (id: DesignSystemSpec['id']) => void;
}

export const DesignSystemDrawer: React.FC<DesignSystemDrawerProps> = ({
  isOpen,
  onClose,
  activeSpec,
  allSpecs,
  onSelectVersion,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyValue = (key: string, val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const copyFigmaJson = () => {
    const payload = JSON.stringify(
      {
        designSystem: activeSpec.name,
        reference: activeSpec.referenceNote,
        typography: {
          display: activeSpec.displayFont,
          body: activeSpec.bodyFont,
          mono: activeSpec.monoFont,
        },
        colors: activeSpec.palette,
        radius: activeSpec.radiusScale,
        motion: activeSpec.motionCurve,
      },
      null,
      2
    );
    copyValue('json', payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs" role="dialog" aria-modal="true">
      <div className="w-full max-w-md bg-white text-slate-900 h-full overflow-y-auto border-l border-slate-200 p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <p className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                Figma Design System Specs
              </p>
              <h3 className="text-xl font-semibold tracking-tight mt-1">
                {activeSpec.code}. {activeSpec.name}
              </h3>
              <p className="text-xs text-slate-500 mt-1">{activeSpec.referenceNote}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close design system inspector"
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
              Switch Design Version
            </p>
            <div className="grid grid-cols-2 gap-2">
              {allSpecs.map((spec) => (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => onSelectVersion(spec.id)}
                  className={`text-left p-2.5 rounded-lg border text-xs transition-all ${
                    spec.id === activeSpec.id
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="font-mono opacity-75">{spec.code}</div>
                  <div className="font-semibold truncate mt-0.5">{spec.name}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
              60 · 30 · 10 Color Tokens
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {Object.entries(activeSpec.palette).map(([token, hex]) => (
                <button
                  key={token}
                  type="button"
                  onClick={() => copyValue(token, hex)}
                  className="flex items-center gap-2.5 p-2 rounded-lg border border-slate-200 hover:border-slate-300 text-left transition-colors"
                >
                  <span
                    className="w-7 h-7 rounded-md border border-black/10 shrink-0"
                    style={{ backgroundColor: hex }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium capitalize text-slate-900">{token}</div>
                    <div className="text-[11px] font-mono text-slate-500 truncate">
                      {copiedKey === token ? 'Copied' : hex}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Typography &amp; Scale
            </p>
            <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Display Face</span>
                <span className="font-semibold text-slate-900">{activeSpec.displayFont}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Body Prose</span>
                <span className="font-semibold text-slate-900">{activeSpec.bodyFont}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Tabular / Mono</span>
                <span className="font-mono text-slate-900">{activeSpec.monoFont}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200">
                <span className="text-slate-500">Radius Math</span>
                <span className="text-slate-900 text-right">{activeSpec.radiusScale}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Motion Curve</span>
                <span className="font-mono text-[11px] text-slate-900 text-right">{activeSpec.motionCurve}</span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
              Architectural Patterns Used
            </p>
            <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
              {activeSpec.keyPatterns.map((pat, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono text-slate-400 mt-0.5">0{i + 1}</span>
                  <span>{pat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-slate-200">
          <button
            type="button"
            onClick={copyFigmaJson}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            {copiedKey === 'json' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copiedKey === 'json' ? 'Copied Figma Tokens JSON' : 'Copy Figma Design Tokens JSON'}
          </button>
        </div>
      </div>
    </div>
  );
};
