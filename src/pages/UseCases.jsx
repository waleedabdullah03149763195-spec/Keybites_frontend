import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useMotionEngine } from '../hooks/useMotionEngine'

export default function UseCases() {
  useMotionEngine()
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', 'Engineering', 'Marketing', 'Sales', 'Operations', 'Support']

  const useCasesList = [
    {
      category: 'Marketing',
      agent: 'Research Agent',
      title: 'Automated Competitive Intelligence',
      desc: 'Scans web sources, monitors competitor pricing and features, summarizes market trends, and outputs structured intelligence briefs automatically.',
      results: ['85% reduction in manual research time', 'Daily competitive alerts in Slack', 'Automated executive summaries'],
      badge: 'Popular',
    },
    {
      category: 'Support',
      agent: 'Support Agent',
      title: 'Autonomous Tier-1 Support & Triage',
      desc: 'Resolves repetitive user tickets, checks account status, parses logs, and escalates complex edge cases to human reps with complete context attached.',
      results: ['70% auto-resolution rate', '<45s average resolution time', 'Zero missed escalations'],
      badge: 'High Impact',
    },
    {
      category: 'Sales',
      agent: 'Sales Agent',
      title: 'Lead Scoring & Outreach Sequences',
      desc: 'Qualifies incoming leads from CRM, generates personalized email sequences, syncs meeting notes, and updates deal pipeline stages in real time.',
      results: ['4.2x faster lead response time', '35% higher response rate', 'Automatic CRM data hygiene'],
      badge: 'Revenue Multiplier',
    },
    {
      category: 'Engineering',
      agent: 'Data Agent',
      title: 'Natural Language SQL & Reporting',
      desc: 'Translates plain English queries into optimized SQL, executes against data warehouses, and generates formatted reports for stakeholders.',
      results: ['Instant data access for non-technical teams', 'Reduced BI team backlog', 'Zero SQL syntax errors'],
      badge: 'Developer Favorite',
    },
    {
      category: 'Engineering',
      agent: 'Design Agent',
      title: 'UI Generation & Design System Audit',
      desc: 'Audits component libraries for brand consistency, generates UI ideas, and converts Figma wireframes into clean code components.',
      results: ['Full design system compliance', '10x faster UI prototyping', 'Automated token extraction'],
      badge: 'Design System',
    },
    {
      category: 'Operations',
      agent: 'Automation Agent',
      title: 'Multi-Tool Cross-Platform Scheduling',
      desc: 'Schedules and coordinates recurring workflows across Slack, Notion, GitHub, and Linear with automatic retries and failure alerts.',
      results: ['Eliminates manual task handoffs', 'Guaranteed execution SLAs', 'Full audit logging for operations'],
      badge: 'Automation',
    },
  ]

  const filteredCases = activeCategory === 'All'
    ? useCasesList
    : useCasesList.filter((c) => c.category === activeCategory)

  return (
    <div className="bg-white text-ink min-h-screen font-sans overflow-x-hidden">
      <Header />

      <main className="min-h-screen">
        {/* HERO SECTION */}
        <section className="relative min-h-[75vh] flex flex-col items-center justify-center overflow-hidden pt-28 pb-16">
          <div className="pointer-events-none absolute inset-0" style={{ zIndex: 0 }}>
            <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-electric/[0.07] blur-[160px]" />
          </div>

          <div className="relative z-10 section-padding max-container w-full text-center">
            <div className="mb-8" style={{ opacity: 0, transform: 'scale(0.8)' }}>
              <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-electric border border-electric/20 rounded-full px-5 py-2 bg-electric/5">
                Use Cases
              </span>
            </div>

            <div className="max-w-4xl mx-auto mb-8">
              <h1 className="text-display-xl font-bold text-ink">Built for Every Department</h1>
              <h1 className="text-display-xl font-bold gradient-text">and Workstream</h1>
            </div>

            <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-ink/50 leading-relaxed">
              Discover how teams use Keybites autonomous AI agents to automate research, design, sales, support, data, and operations.
            </p>

            {/* Filter Tabs */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-ink text-white shadow-md'
                      : 'bg-surface text-ink/60 hover:text-ink hover:bg-surface-warm border border-ink/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* USE CASES GRID */}
        <section className="py-16 md:py-24 border-b border-rule">
          <div className="section-padding max-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredCases.map((uc) => (
                <div
                  key={uc.title}
                  className="group relative bg-white rounded-3xl border border-ink/[0.08] p-8 flex flex-col justify-between hover:border-ink/20 hover:shadow-xl transition-all duration-300"
                  style={{ opacity: 0, transform: 'translateY(30px)' }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-[11px] font-mono text-electric font-semibold uppercase tracking-wider bg-electric/10 px-3 py-1 rounded-full">
                        {uc.agent}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
                        {uc.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-ink mb-3 group-hover:text-blue-600 transition-colors">
                      {uc.title}
                    </h3>
                    <p className="text-sm text-ink/50 leading-relaxed mb-6">{uc.desc}</p>
                  </div>

                  <div>
                    <div className="pt-6 border-t border-ink/[0.06] space-y-2 mb-6">
                      <p className="text-[11px] font-semibold text-ink/30 uppercase tracking-wider">Key Impact</p>
                      {uc.results.map((res, i) => (
                        <div key={i} className="flex items-center gap-2 text-[12px] text-ink/70">
                          <svg className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{res}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-ink group-hover:text-blue-600 transition-colors"
                    >
                      <span>Explore this use case</span>
                      <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* METRICS & PROOF */}
        <section className="py-20 md:py-32 bg-surface border-b border-rule">
          <div className="section-padding max-container text-center">
            <h2 className="text-display-md font-bold text-ink mb-12">Proven ROI Across Enterprises</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl border border-ink/[0.06]">
                <div className="text-display-md font-bold text-blue-600 mb-2">10x</div>
                <div className="text-sm font-semibold text-ink mb-1">Faster Task Execution</div>
                <p className="text-xs text-ink/40 leading-relaxed">Automated workflows replace hours of manual copy-pasting and search.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-ink/[0.06]">
                <div className="text-display-md font-bold text-violet-600 mb-2">99.9%</div>
                <div className="text-sm font-semibold text-ink mb-1">Uptime SLA</div>
                <p className="text-xs text-ink/40 leading-relaxed">Enterprise infrastructure built for high availability and zero downtime.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-ink/[0.06]">
                <div className="text-display-md font-bold text-emerald-600 mb-2">500+</div>
                <div className="text-sm font-semibold text-ink mb-1">Tools Supported</div>
                <p className="text-xs text-ink/40 leading-relaxed">Direct API connectors to Slack, GitHub, Notion, Linear, Gmail, and more.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA BOTTOM */}
        <section className="py-24 md:py-36 bg-white text-center">
          <div className="section-padding max-container">
            <h2 className="text-display-md font-bold text-ink mb-6">Transform Your Team's Workflows</h2>
            <p className="text-xl text-ink/50 max-w-xl mx-auto mb-10">
              Deploy Keybites agents tailored specifically to your organization's tools and goals.
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-ink hover:bg-ink/90 rounded-full transition-colors">
                Request a Custom Demo
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}