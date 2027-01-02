'use client';

import React, { useState } from 'react';

// ============================================================================
// ඔබේ විස්තර මෙහි ඇතුළත් කර ඇත — ඊමේල් එක සහ Formspree ලින්ක් එක පමණක් පරීක්ෂා කරන්න
// ============================================================================
const CONFIG = {
  brandName: 'UDA Apps',
  founderName: 'Udara',
  contactEmail: 'hello@aabready.com', // ඔබේ සැබෑ ඊමේල් ලිපිනය වෙනස් නම් මෙතන මාරු කරන්න
  githubUrl: 'https://github.com/udaapps',
  formspreeEndpoint: 'https://formspree.io/f/xoewzqgq', // Formspree හැදුවාම ලින්ක් එක මෙතනට දමන්න (හිස්ව තිබුණත් email app එකෙන් වැඩ කරයි)
  slotsAvailable: '4 Audit Slots Left — Jan 2027',
};

const DELIVERABLES = [
  {
    badge: '01',
    title: 'Full Descriptor Mapping',
    description:
      'Every module, webhook, web panel, condition, and scope inside your atlassian-connect.json mapped cleanly to a Forge manifest.yml architecture.',
  },
  {
    badge: '02',
    title: 'Blocker & Runs on Atlassian Audit',
    description:
      'Exact breakdown of JWT auth dependencies, iframe UI gaps, external server calls, storage migration paths, and Runs on Atlassian eligibility.',
  },
  {
    badge: '03',
    title: 'Fixed-Price Rewrite Roadmap',
    description:
      'Step-by-step migration sequence, engineering effort estimate, and a guaranteed fixed-price quote if you want us to handle the Forge rewrite sprint.',
  },
  {
    badge: '04',
    title: 'White-Label PDF + Async Q&A',
    description:
      'Zero meetings or timezone delays. Receive a clean, client-ready PDF report plus 7 days of follow-up technical Q&A via email or Slack.',
  },
];

const SAMPLE_MAPPING = [
  {
    connect: 'baseUrl + authentication: { type: "jwt" }',
    forge: 'Native Forge Auth (No external server / JWT)',
    risk: 'Low — Cuts hosting cost',
  },
  {
    connect: 'webPanels (iframe right context)',
    forge: 'jira:issuePanel (UI Kit or Custom UI)',
    risk: 'Medium — Check custom JS',
  },
  {
    connect: 'webhooks: jira:issue_updated',
    forge: 'trigger: avi:jira:updated:issue',
    risk: 'Low — Direct mapping',
  },
  {
    connect: 'scopes: ["READ", "WRITE"]',
    forge: 'Granular OAuth (read:jira-work, storage:app)',
    risk: 'Low — Faster security approval',
  },
];

const FAQS = [
  {
    q: 'Why do you work 100% asynchronously (email & messaging only)?',
    a: 'Eliminating scheduling back-and-forth across EU, US, and AU timezones lets me focus purely on engineering and guarantee a 72-business-hour turnaround. All questions, updates, and follow-ups happen cleanly over email or Slack.',
  },
  {
    q: 'Do you work white-label and sign NDAs for Atlassian Solution Partners?',
    a: 'Yes. I sign your standard mutual NDA before you share any files. For Solution Partners, the final PDF report is delivered completely unbranded so you can share it straight with your client.',
  },
  {
    q: 'What do you need from us to start the 72-hour audit?',
    a: 'Just your atlassian-connect.json file and a short note via email on how the app is hosted and used. Read-only access to the code repo helps with deeper estimates, but is optional.',
  },
  {
    q: 'How does the 100% sprint credit and payment work?',
    a: 'The audit is a flat $750 USD billed upfront via commercial invoice (US ACH or international SWIFT wire). If you move forward with a Forge Rewrite Sprint ($3,000–$8,000) within 14 days, the full $750 is credited 100% toward the sprint.',
  },
];

export default function ConnectToForgeAuditPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    role: 'Atlassian Solution Partner',
    details: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!CONFIG.formspreeEndpoint) {
      const subject = encodeURIComponent(
        `Connect-to-Forge $750 Audit Request — ${formState.company || formState.name}`
      );
      const body = encodeURIComponent(
        `Name: ${formState.name}\nWork Email: ${formState.email}\nCompany: ${formState.company}\nType: ${formState.role}\n\nApp / Backlog Details:\n${formState.details}`
      );
      window.location.href = `mailto:${CONFIG.contactEmail}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch(CONFIG.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formState),
      });

      if (res.ok) {
        setStatus('success');
        setFormState({
          name: '',
          email: '',
          company: '',
          role: 'Atlassian Solution Partner',
          details: '',
        });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900">
      {/* Top Urgency Bar */}
      <div className="bg-slate-950 px-4 py-2.5 text-center text-xs font-medium text-slate-200 sm:text-sm">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          Atlassian Connect End of Support: <strong className="text-white">January 31, 2027</strong>
          <span className="hidden text-slate-500 sm:inline">|</span>
          <span className="hidden text-amber-300 sm:inline">{CONFIG.slotsAvailable}</span>
        </span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5 font-bold tracking-tight text-slate-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
              U
            </span>
            <span className="text-base sm:text-lg">{CONFIG.brandName}</span>
            <span className="hidden rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 sm:inline">
              Forge Audits
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#deliverables" className="transition hover:text-slate-900">
              Deliverables
            </a>
            <a href="#sample-preview" className="transition hover:text-slate-900">
              Sample Audit
            </a>
            <a href="#who-its-for" className="transition hover:text-slate-900">
              Pricing
            </a>
            <a href="#faq" className="transition hover:text-slate-900">
              FAQ
            </a>
          </nav>

          <a
            href="#audit-form"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Request $750 Audit
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-white">
          <div className="mx-auto max-w-5xl px-4 pb-16 pt-14 text-center sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 sm:text-sm">
              <span>100% Async TypeScript &amp; Forge Engineering — Zero Meetings Required</span>
            </div>

            <h1 className="mx-auto max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.12]">
              Fixed-Price Atlassian Connect-to-Forge Readiness Audit{' '}
              <span className="text-blue-600">($750)</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Clear your Connect backlog without endless discovery calls. Send your{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm font-semibold text-slate-800">
                atlassian-connect.json
              </code>{' '}
              via email and get a complete Forge mapping PDF, blocker report, and fixed-price rewrite quote in{' '}
              <strong className="font-semibold text-slate-900">72 business hours</strong>.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href="#audit-form"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:w-auto"
              >
                Request $750 Audit (72h Delivery)
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>

              <a
                href="#sample-preview"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50 sm:w-auto"
              >
                See Sample Audit Output
              </a>
            </div>

            {/* Trust Strip */}
            <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-4">
              {[
                { value: '72 Hours', label: 'PDF Delivery' },
                { value: '100% Async', label: 'Email / Slack Only' },
                { value: '100% Credited', label: 'Toward Rewrite Sprint' },
                { value: 'NDA Ready', label: 'White-Label PDF' },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="text-sm font-bold text-slate-900 sm:text-base">{item.value}</div>
                  <div className="text-xs text-slate-500">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section id="deliverables" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              What You Receive in 72 Hours
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Clear engineering blueprint — delivered straight to your inbox
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Built so your delivery lead can hand the report straight to developers, or approve a fixed-price Forge rewrite sprint with zero guesswork.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {DELIVERABLES.map((item) => (
              <div
                key={item.badge}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200 sm:p-7"
              >
                <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700">
                  {item.badge}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Sample Audit Preview */}
        <section id="sample-preview" className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Sample Audit Excerpt
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                Example of what goes into your PDF report
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Every descriptor entry is audited, mapped to its exact Forge equivalent, and scored for migration risk.
              </p>
            </div>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-100/80 text-xs font-semibold uppercase tracking-wider text-slate-600">
                  <tr>
                    <th className="px-6 py-3.5">Legacy Connect Descriptor</th>
                    <th className="px-6 py-3.5">Target Forge Architecture</th>
                    <th className="px-6 py-3.5">Migration Risk &amp; Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {SAMPLE_MAPPING.map((row) => (
                    <tr key={row.connect} className="hover:bg-slate-50/70">
                      <td className="px-6 py-4 font-mono text-xs text-slate-700">{row.connect}</td>
                      <td className="px-6 py-4 font-mono text-xs font-medium text-blue-700">
                        {row.forge}
                      </td>
                      <td className="px-6 py-4 text-xs font-medium text-slate-700">{row.risk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Audience + Pricing */}
        <section id="who-its-for" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                  Built for Busy Atlassian Teams
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  Who uses this async audit?
                </h2>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-bold text-slate-900">
                  1. Silver &amp; Gold Atlassian Solution Partners
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Your team is busy with Cloud migrations and Java/Groovy work while client private Connect apps pile up. Use {CONFIG.brandName} as reliable, white-label TypeScript/Forge overflow capacity via email or Slack.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-bold text-slate-900">
                  2. Internal Jira, JSM &amp; Confluence Teams
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Seeing Connect deprecation warnings in your Admin Console? Get a clear, zero-fluff technical roadmap without pulling your core engineers off product work.
                </p>
              </div>

              {/* Specialist Box */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Lead Engineer — {CONFIG.founderName} ({CONFIG.brandName})
                  </p>
                  <a
                    href={CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    GitHub Profile
                  </a>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Independent TypeScript &amp; Atlassian Forge developer building native 100% Forge apps for Confluence and Jira (including approval workflows and security/PII scanning tools).
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    'Atlassian Forge CLI',
                    'TypeScript / Node.js',
                    'Resolvers & Product Triggers',
                    'UI Kit & Custom UI',
                    'Forge Storage / KVS',
                    'Jira / JSM / Confluence APIs',
                    'Runs on Atlassian (Zero-Egress)',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Pricing Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border-2 border-blue-600 bg-white p-7 shadow-lg sm:p-8">
                <div className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  100% Credited Toward Rewrite Sprint
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold tracking-tight text-slate-950">
                    $750
                  </span>
                  <span className="text-sm font-medium text-slate-500">USD / flat per app</span>
                </div>

                <p className="mt-3 text-sm text-slate-600">
                  One flat price. No hourly surprises, no sales calls required.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  {[
                    'Complete atlassian-connect.json to manifest.yml map',
                    'Auth, webhook & UI migration blocker report',
                    'Runs on Atlassian eligibility checklist',
                    'Guaranteed fixed-price rewrite sprint quote',
                    'White-label PDF + 7 days email/Slack Q&A',
                    'Delivered within 72 business hours',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <svg
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                  <strong className="text-slate-900">Zero-Risk Guarantee:</strong> Approve a Forge Rewrite Sprint ($3,000–$8,000) within 14 days and the full <strong className="text-slate-900">$750</strong> is deducted from your sprint invoice.
                </div>

                <a
                  href="#audit-form"
                  className="mt-6 block w-full rounded-xl bg-blue-600 px-5 py-3.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  Reserve Your Slot via Email
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Simple 3-Step Async Process */}
        <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                100% Async Process
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                Three simple steps — all over email
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  step: 'Step 1',
                  title: 'Send Basic Details',
                  desc: 'Submit the form below or email directly. I reply within 12 hours with an NDA (if required) and invoice.',
                },
                {
                  step: 'Step 2',
                  title: 'Share Descriptor File',
                  desc: 'Email your atlassian-connect.json (and optional read-only repo link). The 72-hour audit clock starts immediately.',
                },
                {
                  step: 'Step 3',
                  title: 'Receive PDF Blueprint',
                  desc: 'Get your complete migration PDF report + fixed rewrite quote. Ask any follow-up questions over email or Slack.',
                },
              ].map((item) => (
                <div key={item.step} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="p-5 sm:p-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-semibold text-slate-900 sm:text-base">
                      {item.q}
                    </span>
                    <span className="shrink-0 text-slate-400">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Email / Async Form Section */}
        <section id="audit-form" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 text-white shadow-xl">
            <div className="grid lg:grid-cols-12">
              {/* Left Async Info */}
              <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-5">
                <div>
                  <span className="inline-flex rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300">
                    {CONFIG.slotsAvailable}
                  </span>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                    Start your audit — no call needed
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Send a quick message using the form or email me directly. Everything is handled asynchronously so you save time.
                  </p>

                  <div className="mt-8 space-y-4">
                    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-xs text-slate-300">
                      <div className="font-semibold text-white">Direct Email ({CONFIG.founderName})</div>
                      <a
                        href={`mailto:${CONFIG.contactEmail}`}
                        className="mt-1 inline-block text-sm font-medium text-blue-400 hover:underline"
                      >
                        {CONFIG.contactEmail}
                      </a>
                      <div className="mt-2 text-slate-400">
                        Reply time: under 12 business hours (EU, US &amp; AU friendly).
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 text-xs text-slate-400">
                      <strong className="text-slate-200">Prefer Slack?</strong> Let me know in your message and we can continue in a shared Slack channel after onboarding.
                    </div>
                  </div>
                </div>

                <p className="mt-8 text-xs text-slate-500">
                  Independent Atlassian Forge specialist ({CONFIG.brandName}). Not affiliated with Atlassian Pty Ltd.
                </p>
              </div>

              {/* Right Form */}
              <div className="bg-white p-8 text-slate-900 sm:p-10 lg:col-span-7">
                <h3 className="text-lg font-bold text-slate-900">Request a $750 Audit Slot</h3>
                <p className="mt-1 text-sm text-slate-500">
                  I will reply by email with next steps and an optional NDA within 12 hours.
                </p>

                {status === 'success' ? (
                  <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
                    <h4 className="font-bold">Message Sent</h4>
                    <p className="mt-1 text-sm">
                      Thank you! I will review your note and reply by email within 12 business hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="Alex Morgan"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="alex@partner-agency.com"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Company / Partner Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.company}
                          onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                          placeholder="Acme Cloud Partners"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Organization Type
                        </label>
                        <select
                          value={formState.role}
                          onChange={(e) => setFormState({ ...formState, role: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                        >
                          <option>Atlassian Solution Partner</option>
                          <option>Internal Jira / Confluence Team</option>
                          <option>Marketplace Vendor</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Brief App Context (Jira / JSM / Confluence, number of apps) *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formState.details}
                        onChange={(e) => setFormState({ ...formState, details: e.target.value })}
                        placeholder="e.g., We have 2 private Connect apps for Jira Cloud using webhooks and an issue panel, and want a clear Forge migration roadmap."
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                      />
                    </div>

                    {status === 'error' && (
                      <p className="text-xs font-medium text-red-600">
                        Form submission failed. Please email {CONFIG.contactEmail} directly.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
                    >
                      {status === 'submitting' ? 'Sending...' : 'Request $750 Audit via Email'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2027 {CONFIG.brandName}. All rights reserved.</p>
          <p>100% Async Atlassian Connect-to-Forge Audits • White-Label Partner Sprints</p>
        </div>
      </footer>
    </div>
  );
}