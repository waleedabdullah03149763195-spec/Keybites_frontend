import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useMotionEngine } from '../hooks/useMotionEngine'

export default function Agents() {
  useMotionEngine()

  const title1 = 'Software Solutions Built'
  const title2 = 'for Your Business'

  const agentsList = [
    {
      name: 'Research Agent',
      desc: 'Instantly searches the web, internal knowledge, and company data to deliver accurate insights, summaries, and citations in seconds.',
      tags: ['Web Search', 'Document Analysis', 'Summarization', 'Citations'],
      color: '#3b82f6',
      widget: (
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-4" style={{ opacity: 0, transform: 'translateY(-4px)' }}>
            <div className="h-7 flex-1 bg-ink/[0.04] rounded-lg flex items-center px-3 gap-2">
              <svg className="w-3.5 h-3.5 text-ink/25" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="text-[11px] text-ink/30 font-mono">competitor pricing strategy 2024</span>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white rounded-xl border border-ink/[0.06] px-3 py-2.5" style={{ opacity: 0, transform: 'translateX(-8px)' }}>
            <span className="text-[9px] font-bold uppercase tracking-wider text-blue-500 bg-blue-50 px-2 py-0.5 rounded-md flex-shrink-0">Web</span>
            <span className="text-[12px] font-medium text-ink/70 flex-1 truncate">Market Analysis Q4</span>
            <span className="text-[10px] font-mono text-ink/25">94%</span>
          </div>
          <div className="flex items-center gap-3 bg-white rounded-xl border border-ink/[0.06] px-3 py-2.5" style={{ opacity: 0, transform: 'translateX(-8px)' }}>
            <span className="text-[9px] font-bold uppercase tracking-wider text-blue-500 bg-blue-50 px-2 py-0.5 rounded-md flex-shrink-0">Doc</span>
            <span className="text-[12px] font-medium text-ink/70 flex-1 truncate">Competitor Pricing Sheet</span>
            <span className="text-[10px] font-mono text-ink/25">87%</span>
          </div>
          <div className="flex items-center gap-3 bg-white rounded-xl border border-ink/[0.06] px-3 py-2.5" style={{ opacity: 0, transform: 'translateX(-8px)' }}>
            <span className="text-[9px] font-bold uppercase tracking-wider text-blue-500 bg-blue-50 px-2 py-0.5 rounded-md flex-shrink-0">DB</span>
            <span className="text-[12px] font-medium text-ink/70 flex-1 truncate">Customer Survey Results</span>
            <span className="text-[10px] font-mono text-ink/25">82%</span>
          </div>
        </div>
      ),
    },
    {
      name: 'Design Agent',
      desc: 'Creates polished interfaces, audits design systems, and transforms ideas into production-ready UI aligned with your brand.',
      tags: ['UI Generation', 'Design Systems', 'Prototyping', 'Brand Audit'],
      color: '#8b5cf6',
      widget: (
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-3" style={{ opacity: 0, transform: 'translateY(-4px)' }}>
            <div className="flex items-center gap-1.5 bg-violet-50 px-2.5 py-1 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
              <span className="text-[10px] text-violet-600 font-semibold">Design System Audit</span>
            </div>
            <span className="text-[10px] text-ink/20 font-mono">3 issues found</span>
          </div>
          <div className="flex gap-2">
            <div className="flex-1 bg-white rounded-xl border border-ink/[0.06] p-2.5 text-center" style={{ opacity: 0, transform: 'translateY(8px)' }}>
              <div className="w-8 h-8 rounded-lg mx-auto mb-1.5 border border-ink/[0.06] bg-blue-500" />
              <span className="text-[10px] font-medium text-ink/50 block">Primary</span>
              <span className="text-[9px] font-mono text-ink/20">#3B82F6</span>
            </div>
            <div className="flex-1 bg-white rounded-xl border border-ink/[0.06] p-2.5 text-center" style={{ opacity: 0, transform: 'translateY(8px)' }}>
              <div className="w-8 h-8 rounded-lg mx-auto mb-1.5 border border-ink/[0.06] bg-slate-50" />
              <span className="text-[10px] font-medium text-ink/50 block">Surface</span>
              <span className="text-[9px] font-mono text-ink/20">#F8FAFC</span>
            </div>
            <div className="flex-1 bg-white rounded-xl border border-ink/[0.06] p-2.5 text-center" style={{ opacity: 0, transform: 'translateY(8px)' }}>
              <div className="w-8 h-8 rounded-lg mx-auto mb-1.5 border border-ink/[0.06] bg-violet-500" />
              <span className="text-[10px] font-medium text-ink/50 block">Accent</span>
              <span className="text-[9px] font-mono text-ink/20">#8B5CF6</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      name: 'Sales Agent',
      desc: 'Qualifies leads, drafts personalized outreach, syncs with your CRM, and helps your sales team close more deals.',
      tags: ['Lead Scoring', 'Email Sequences', 'CRM Sync', 'Pipeline Insights'],
      color: '#06b6d4',
      widget: (
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-3" style={{ opacity: 0, transform: 'translateY(-4px)' }}>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
              <span className="text-[10px] text-ink/30 font-semibold">Active Pipeline</span>
            </div>
            <span className="text-[11px] font-bold text-ink/60">$135K</span>
          </div>
          <div className="flex items-center gap-3 bg-white rounded-xl border border-ink/[0.06] px-3 py-2.5" style={{ opacity: 0, transform: 'translateX(-8px)' }}>
            <div className="flex-1 min-w-0">
              <span className="text-[12px] font-medium text-ink/70 block">Acme Corp</span>
              <span className="text-[9px] text-ink/25">Qualified</span>
            </div>
            <span className="text-[11px] font-semibold text-ink/50">$42K</span>
          </div>
          <div className="flex items-center gap-3 bg-white rounded-xl border border-ink/[0.06] px-3 py-2.5" style={{ opacity: 0, transform: 'translateX(-8px)' }}>
            <div className="flex-1 min-w-0">
              <span className="text-[12px] font-medium text-ink/70 block">Globex Inc</span>
              <span className="text-[9px] text-ink/25">Proposal</span>
            </div>
            <span className="text-[11px] font-semibold text-ink/50">$28K</span>
          </div>
        </div>
      ),
    },
    {
      name: 'Support Agent',
      desc: 'Handles Tier-1 support automatically, resolves common issues instantly, and escalates complex cases with full context.',
      tags: ['Ticket Triage', 'Auto-Resolution', 'Escalation', 'Knowledge Base'],
      color: '#10b981',
      widget: (
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-3" style={{ opacity: 0, transform: 'translateY(-4px)' }}>
            <div className="flex items-center gap-1.5 bg-emerald-50 px-2.5 py-1 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-[10px] text-emerald-600 font-semibold">Auto-resolve: ON</span>
            </div>
            <span className="text-[10px] text-ink/20 font-mono">3 tickets</span>
          </div>
          <div className="flex items-center gap-3 bg-white rounded-xl border border-ink/[0.06] px-3 py-2.5" style={{ opacity: 0, transform: 'translateX(-8px)' }}>
            <span className="text-[10px] font-mono text-ink/25">#1284</span>
            <span className="text-[12px] font-medium text-ink/60 flex-1 truncate">Login timeout on mobile</span>
            <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md text-emerald-600 bg-emerald-50">resolved</span>
          </div>
        </div>
      ),
    },
    {
      name: 'Data Agent',
      desc: 'Connects to your data warehouse, generates SQL automatically, and delivers dashboards your team can actually understand.',
      tags: ['SQL Generation', 'Dashboards', 'Anomaly Detection', 'Reporting'],
      color: '#f59e0b',
      widget: (
        <div className="space-y-3">
          <div className="bg-ink/[0.03] rounded-lg p-2.5 mb-3" style={{ opacity: 0, transform: 'translateY(-4px)' }}>
            <span className="text-[9px] font-mono text-ink/25 block mb-1">Generated SQL</span>
            <code className="text-[11px] font-mono text-amber-600/70">SELECT region, SUM(revenue) FROM orders GROUP BY region</code>
          </div>
        </div>
      ),
    },
    {
      name: 'Automation Agent',
      desc: 'Automates repetitive work across your tools, schedules recurring workflows, and keeps your business running without manual intervention.',
      tags: ['Workflow Builder', 'Scheduling', 'Integrations', 'Error Handling'],
      color: '#ec4899',
      widget: (
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-3" style={{ opacity: 0, transform: 'translateY(-4px)' }}>
            <span className="text-[10px] font-semibold text-ink/30">Workflow Run #247</span>
            <span className="text-[9px] text-ink/15 font-mono">· 12s elapsed</span>
          </div>
        </div>
      ),
    },
  ]

  return (
    <div className="bg-white text-ink min-h-screen font-sans overflow-x-hidden">
      <Header />

      <main className="min-h-screen">
        {/* HERO SECTION */}
        <section className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden pt-28 pb-16">
          <div className="pointer-events-none absolute inset-0" style={{ zIndex: 0 }}>
            <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-electric/[0.07] blur-[160px]" />
            <div className="absolute right-1/4 bottom-1/4 w-[500px] h-[500px] rounded-full bg-violet-accent/[0.05] blur-[140px]" />
          </div>

          <div className="relative z-10 section-padding max-container w-full text-center">
            <div className="flex flex-col items-center">
              <span className="inline-flex items-center gap-2 rounded-xl border border-electric/20 bg-electric/[0.06] px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-electric-light mb-8" style={{ opacity: 0, transform: 'scale(0.8)' }}>
                <span className="block w-1.5 h-1.5 rounded-full bg-electric animate-glow-pulse" />
                AI Agents
              </span>

              <div className="max-w-5xl">
                <h1 className="text-display-xl font-bold text-ink" aria-label={title1}>
                  {title1.split(' ').map((word, wi) => (
                    <span key={wi} className="inline-flex" style={{ whiteSpace: 'nowrap' }}>
                      {word.split('').map((char, ci) => (
                        <span key={ci} className="inline-block" style={{ opacity: 0, transform: 'translateY(100%)' }}>
                          {char}
                        </span>
                      ))}
                      <span className="inline-block" style={{ whiteSpace: 'pre', opacity: 0, transform: 'translateY(100%)' }}>
                        {' '}
                      </span>
                    </span>
                  ))}
                </h1>

                <h1 className="text-display-xl font-bold gradient-text" aria-label={title2}>
                  {title2.split(' ').map((word, wi) => (
                    <span key={wi} className="inline-flex" style={{ whiteSpace: 'nowrap' }}>
                      {word.split('').map((char, ci) => (
                        <span key={ci} className="inline-block" style={{ opacity: 0, transform: 'translateY(100%)' }}>
                          {char}
                        </span>
                      ))}
                      <span className="inline-block" style={{ whiteSpace: 'pre', opacity: 0, transform: 'translateY(100%)' }}>
                        {' '}
                      </span>
                    </span>
                  ))}
                </h1>
              </div>

              <p className="mt-8 max-w-2xl text-lg md:text-xl text-ink/50 leading-relaxed" style={{ opacity: 0, filter: 'blur(12px)' }}>
                Five core services including Web Development, Mobile Apps, Desktop Applications, Embedded Systems Integration, and Cloud Hosting—designed to help businesses innovate and grow.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-center gap-4" style={{ opacity: 0, filter: 'blur(12px)' }}>
                <a href="#agents" className="group inline-flex items-center gap-2 rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-ink/90">
                  Explore All Agents
                  <svg className="w-4 h-4 transition-transform group-hover:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </a>
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-8 py-3.5 text-sm font-semibold text-ink transition-all hover:bg-surface">
                  Talk to Sales
                </Link>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-ink/[0.08] to-transparent" />
        </section>

        {/* AGENTS LINEUP GRID */}
        <section id="agents" className="py-24 md:py-32 lg:py-40 border-b border-rule-dark">
          <div className="section-padding max-container">
            <div className="mb-16 md:mb-20">
              <p className="text-electric text-sm font-medium tracking-widest uppercase mb-4" style={{ opacity: 0, transform: 'scale(0.8)' }}>
                Meet the Agents
              </p>
              <h2 className="text-display-lg font-bold text-ink max-w-3xl">
                <span className="block overflow-hidden pb-[0.15em]">
                  <span className="block" style={{ opacity: 0, transform: 'translateY(120%)' }}>
                    Six AI agents. One intelligent platform.
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.15em]">
                  <span className="block" style={{ opacity: 0, transform: 'translateY(120%)' }}>
                    Unlimited productivity.
                  </span>
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {agentsList.map((ag) => (
                <div key={ag.name} style={{ opacity: 0, transform: 'translateY(60px) scale(0.95)' }}>
                  <Link to="/contact" className="block group h-full">
                    <div className="relative h-full rounded-3xl bg-white border border-ink/[0.06] p-8 md:p-10 flex flex-col transition-all duration-300 hover:border-ink/[0.1] hover:shadow-[0_0_40px_rgba(59,130,246,0.06)]">
                      <div className="bg-[#f8f8f8] rounded-2xl border border-black/[0.06] p-5 md:p-6 mb-6">
                        {ag.widget}
                      </div>

                      <div className="flex-1">
                        <h3 className="overflow-hidden text-2xl md:text-3xl font-bold text-ink mb-3">
                          <span className="block" style={{ opacity: 0, transform: 'translateY(110%)' }}>
                            {ag.name}
                          </span>
                        </h3>
                        <p className="text-ink/50 leading-relaxed text-base md:text-lg max-w-md" style={{ opacity: 0, filter: 'blur(12px)' }}>
                          {ag.desc}
                        </p>
                      </div>

                      <div className="mt-8">
                        <div className="flex flex-wrap gap-2 mb-6">
                          {ag.tags.map((tag) => (
                            <span key={tag} className="inline-block rounded-lg bg-black/[0.05] border border-ink/[0.08] px-3 py-1 text-xs font-medium text-ink/60">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-electric-light transition-colors group-hover:text-ink">
                          View Agent
                          <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* METRICS COUNTER GRID */}
        <section className="py-24 md:py-32 border-b border-rule-dark">
          <div className="section-padding max-container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-black/[0.04] rounded-3xl overflow-hidden border border-black/[0.06]">
              <div className="p-8 md:p-10 text-center bg-white" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <div className="text-display-md font-bold mb-2">
                  <span className="gradient-text" style={{ filter: 'blur(10px)', opacity: 0 }}>
                    0
                  </span>
                </div>
                <div className="text-sm text-ink/40">Core Services</div>
              </div>

              <div className="p-8 md:p-10 text-center bg-white" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <div className="text-display-md font-bold mb-2">
                  <span className="gradient-text" style={{ filter: 'blur(10px)', opacity: 0 }}>
                    0+
                  </span>
                </div>
                <div className="text-sm text-ink/40">Tool Integrations</div>
              </div>

              <div className="p-8 md:p-10 text-center bg-white" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <div className="text-display-md font-bold mb-2">
                  <span className="gradient-text" style={{ filter: 'blur(10px)', opacity: 0 }}>
                    0%
                  </span>
                </div>
                <div className="text-sm text-ink/40">Avg Accuracy</div>
              </div>

              <div className="p-8 md:p-10 text-center bg-white" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <div className="text-display-md font-bold mb-2">
                  <span className="gradient-text" style={{ filter: 'blur(10px)', opacity: 0 }}>
                    0×
                  </span>
                </div>
                <div className="text-sm text-ink/40">Faster Than Manual</div>
              </div>
            </div>
          </div>
        </section>

        {/* OUR DEVELOPMENT PROCESS */}
        <section className="py-24 md:py-32 lg:py-40 border-b border-rule-dark">
          <div className="section-padding max-container">
            <div className="text-center mb-16 md:mb-20">
              <div className="mb-4" style={{ opacity: 0, transform: 'scale(0.8)' }}>
                <p className="text-electric text-sm font-medium tracking-wider uppercase">Our Process</p>
              </div>
              <h2 className="overflow-hidden text-display-md md:text-display-lg font-bold mb-6">
                <span className="block" style={{ opacity: 0, transform: 'translateY(110%)' }}>
                  <span className="text-ink">Our Development Process</span>
                </span>
              </h2>
              <p className="text-lg md:text-xl text-ink/50 max-w-2xl mx-auto" style={{ opacity: 0, filter: 'blur(12px)' }}>
                From discovery to deployment and ongoing support, we follow a proven development process that ensures quality, transparency, and successful project delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { num: '01', title: 'Discovery & Consultation', color: '#3b82f6', desc: 'We begin by understanding your business goals, project requirements, target audience, and technical challenges to define the right solution.' },
                { num: '02', title: 'Design & Architecture', color: '#8b5cf6', desc: 'Our team creates intuitive UI/UX designs and scalable system architectures that provide an excellent user experience and future-ready foundations.' },
                { num: '03', title: 'Development', color: '#22d3ee', desc: 'We build secure, scalable, and high-performance web, mobile, desktop, and embedded software using modern technologies and best development practices.' },
                { num: '04', title: 'Testing & Quality Assurance', color: '#10b981', desc: 'Every feature undergoes comprehensive testing to ensure reliability, security, performance, and compatibility across devices.' },
                { num: '05', title: 'Deployment', color: '#f59e0b', desc: 'We deploy your application to production with optimized infrastructure, cloud hosting, and minimal downtime.' },
                { num: '06', title: 'Maintenance & Support', color: '#ec4899', desc: 'Our relationship continues after launch with regular updates, monitoring, security improvements, and technical support.' },
                { num: '07', title: 'Growth & Optimization', color: '#14b8a6', desc: 'We continuously analyze performance, gather user feedback, and implement improvements that help your business grow over time.' },
              ].map((st) => (
                <div key={st.num} className="relative bg-white rounded-3xl border border-ink/[0.06] p-8" style={{ opacity: 0, transform: 'translateY(30px)' }}>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border" style={{ backgroundColor: `${st.color}08`, borderColor: `${st.color}20` }}>
                    <span className="text-xl font-bold font-mono" style={{ color: st.color }}>
                      {st.num}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-ink mb-3">{st.title}</h3>
                  <p className="text-sm text-ink/50 leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BOTTOM */}
        <section className="py-24 md:py-36 bg-surface text-center border-b border-rule">
          <div className="section-padding max-container">
            <h2 className="text-display-md font-bold text-ink mb-6" style={{ opacity: 0, transform: 'translateY(40px)' }}>
              Let's Turn Your Vision into Reality
            </h2>
            <p className="text-xl text-ink/50 max-w-xl mx-auto mb-10" style={{ opacity: 0, transform: 'translateY(40px)' }}>
              Whether you're a startup, SME, or enterprise, KeyBytes is ready to deliver secure, scalable, and high-performance software solutions tailored to your business needs.
            </p>
            <div className="flex justify-center gap-4" style={{ opacity: 0, transform: 'translateY(40px)' }}>
              <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-ink hover:bg-ink/90 rounded-full transition-colors">
                Get a Free Consultation
              </Link>
              <Link to="/platform" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-ink border border-ink/20 hover:border-ink/40 rounded-full transition-colors">
                Explore Our Services
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}