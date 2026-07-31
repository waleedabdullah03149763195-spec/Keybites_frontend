import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useMotionEngine } from '../hooks/useMotionEngine'

export default function Pricing() {
  useMotionEngine()
  const [annual, setAnnual] = useState(true)
  const [openFaq, setOpenFaq] = useState(null)

  const faqs = [
    {
      q: 'How does task execution billing work?',
      a: 'A task is counted whenever an agent performs an autonomous multi-step execution loop against your tools. Simple reads or context lookups are included free of charge.',
    },
    {
      q: 'Can I add custom tool integrations?',
      a: 'Yes! Pro and Enterprise plans allow you to build custom API connectors using our TypeScript SDK or connect webhooks natively.',
    },
    {
      q: 'What security standards does Keybites comply with?',
      a: 'Keybites is SOC 2 Type II certified, GDPR compliant, and supports AES-256 end-to-end encryption. Enterprise plans can be deployed in isolated single-tenant environments.',
    },
    {
      q: 'Is there a free trial available?',
      a: 'Yes, we offer a 14-day free trial on the Starter and Pro plans with no credit card required so you can test agent workflows risk-free.',
    },
    {
      q: 'How do human approval gates work?',
      a: 'You can configure any agent or step to require explicit human approval before taking sensitive actions like sending emails or pushing code changes.',
    },
  ]

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="bg-white text-ink min-h-screen font-sans overflow-x-hidden">
      <Header />

      <main className="min-h-screen">
        {/* HERO SECTION */}
        <section className="relative min-h-[70vh] flex flex-col items-center justify-center overflow-hidden pt-28 pb-16">
          <div className="pointer-events-none absolute inset-0" style={{ zIndex: 0 }}>
            <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-electric/[0.07] blur-[160px]" />
          </div>

          <div className="relative z-10 section-padding max-container w-full text-center">
            <div className="mb-8" style={{ opacity: 0, transform: 'scale(0.8)' }}>
              <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-electric border border-electric/20 rounded-full px-5 py-2 bg-electric/5">
                Pricing
              </span>
            </div>

            <div className="max-w-4xl mx-auto mb-6">
              <h1 className="text-display-xl font-bold text-ink">Simple, Transparent</h1>
              <h1 className="text-display-xl font-bold gradient-text">Pricing for Every Team</h1>
            </div>

            <p className="max-w-2xl mx-auto text-lg md:text-xl text-ink/50 leading-relaxed mb-10">
              Choose the plan that fits your scale. All plans include full access to memory, reasoning, and tool execution.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className={`text-sm font-medium ${!annual ? 'text-ink' : 'text-ink/40'}`}>Monthly</span>
              <button
                onClick={() => setAnnual(!annual)}
                aria-label="Toggle Annual Billing"
                className="relative w-14 h-8 rounded-full bg-ink/10 p-1 transition-colors duration-300"
              >
                <div
                  className={`w-6 h-6 rounded-full bg-ink shadow-md transition-transform duration-300 ${
                    annual ? 'translate-x-6 bg-blue-600' : 'translate-x-0'
                  }`}
                />
              </button>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-medium ${annual ? 'text-ink' : 'text-ink/40'}`}>Annual</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  Save 20%
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING TIERS GRID */}
        <section className="py-12 md:py-20 border-b border-rule">
          <div className="section-padding max-container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Starter Plan */}
              <div className="bg-white rounded-3xl border border-ink/[0.08] p-8 md:p-10 flex flex-col justify-between hover:border-ink/20 transition-all duration-300" style={{ opacity: 0, transform: 'translateY(30px)' }}>
                <div>
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-ink/40 mb-2">Starter</div>
                  <h3 className="text-2xl font-bold text-ink mb-4">For Small Teams</h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl md:text-5xl font-bold text-ink">${annual ? '39' : '49'}</span>
                    <span className="text-sm text-ink/40 font-medium">/ month</span>
                  </div>
                  <p className="text-sm text-ink/50 leading-relaxed mb-8">
                    Essential autonomous agent capabilities for small projects and growing startups.
                  </p>

                  <ul className="space-y-3.5 pt-6 border-t border-ink/[0.06] mb-8">
                    {['2 Active Agents', '1,000 tasks / month', '5 Tool Integrations', 'Standard Support', 'Basic Analytics'].map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-ink/70">
                        <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link to="/contact" className="w-full text-center py-3.5 px-6 rounded-full border border-ink/20 text-ink font-semibold text-sm hover:border-ink/40 hover:bg-surface transition-all">
                  Get Started
                </Link>
              </div>

              {/* Pro Plan (Featured) */}
              <div className="relative bg-ink text-white rounded-3xl p-8 md:p-10 flex flex-col justify-between shadow-2xl scale-[1.02]" style={{ opacity: 0, transform: 'translateY(30px)' }}>
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full shadow-lg">
                  Most Popular
                </div>

                <div>
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-white/50 mb-2">Pro</div>
                  <h3 className="text-2xl font-bold text-white mb-4">For Growing Companies</h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl md:text-5xl font-bold text-white">${annual ? '159' : '199'}</span>
                    <span className="text-sm text-white/50 font-medium">/ month</span>
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed mb-8">
                    Full lineup of specialized agents with high task limits and custom integrations.
                  </p>

                  <ul className="space-y-3.5 pt-6 border-t border-white/10 mb-8">
                    {[
                      '6 Active Agents (Full Lineup)',
                      '10,000 tasks / month',
                      'Unlimited Tool Integrations',
                      'Priority Support',
                      'Advanced Analytics & Memory Hydration',
                      'Human Approval Checkpoints',
                    ].map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                        <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link to="/contact" className="w-full text-center py-3.5 px-6 rounded-full bg-white text-ink font-bold text-sm hover:bg-white/90 transition-all shadow-md">
                  Start 14-Day Free Trial
                </Link>
              </div>

              {/* Enterprise Plan */}
              <div className="bg-white rounded-3xl border border-ink/[0.08] p-8 md:p-10 flex flex-col justify-between hover:border-ink/20 transition-all duration-300" style={{ opacity: 0, transform: 'translateY(30px)' }}>
                <div>
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-ink/40 mb-2">Enterprise</div>
                  <h3 className="text-2xl font-bold text-ink mb-4">Custom Scale & Compliance</h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl md:text-5xl font-bold text-ink">Custom</span>
                  </div>
                  <p className="text-sm text-ink/50 leading-relaxed mb-8">
                    Dedicated infrastructure, SOC 2 compliance, custom SLAs, and tailored AI agent development.
                  </p>

                  <ul className="space-y-3.5 pt-6 border-t border-ink/[0.06] mb-8">
                    {[
                      'Unlimited Active Agents',
                      'Custom Task Volume',
                      'Dedicated Infrastructure & Single-Tenant',
                      'SOC 2 & GDPR Compliance',
                      '24/7 Dedicated Support & SLA',
                      'Custom TypeScript SDK Connectors',
                    ].map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-ink/70">
                        <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link to="/contact" className="w-full text-center py-3.5 px-6 rounded-full border border-ink/20 text-ink font-semibold text-sm hover:border-ink/40 hover:bg-surface transition-all">
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION SECTION */}
        <section className="py-20 md:py-32 bg-surface">
          <div className="section-padding max-container max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-display-md font-bold text-ink mb-4">Frequently Asked Questions</h2>
              <p className="text-lg text-ink/50">Everything you need to know about Keybites pricing and features.</p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-ink/[0.06] overflow-hidden transition-all">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-semibold text-lg text-ink hover:text-blue-600 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span className={`text-2xl transition-transform duration-300 ${openFaq === idx ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-6 text-sm text-ink/50 leading-relaxed border-t border-ink/[0.04] pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BOTTOM */}
        <section className="py-24 md:py-36 bg-white text-center">
          <div className="section-padding max-container">
            <h2 className="text-display-md font-bold text-ink mb-6">Ready to scale your autonomous workforce?</h2>
            <p className="text-xl text-ink/50 max-w-xl mx-auto mb-10">
              Start building with Keybites today or talk to our sales team for a custom quote.
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-ink hover:bg-ink/90 rounded-full transition-colors">
                Talk to Sales
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}