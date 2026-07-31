import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useMotionEngine } from '../hooks/useMotionEngine'

export default function Workflows() {
  useMotionEngine()

  return (
    <div className="bg-white text-ink min-h-screen font-sans overflow-x-hidden">
      <Header />

      <main className="min-h-screen">
        {/* HERO SECTION */}
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-28 pb-16">
          <div className="absolute inset-0 bg-white" style={{ zIndex: 0 }} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full opacity-30 blur-[140px]"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(59,130,246,0.3) 0%, rgba(139,92,246,0.15) 50%, transparent 70%)',
              zIndex: 0,
            }}
          />

          <div className="relative z-10 section-padding max-container text-center py-20">
            <div className="mb-8" style={{ opacity: 0, transform: 'scale(0.8)' }}>
              <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-electric border border-electric/20 rounded-full px-5 py-2 bg-electric/5">
                About KeyBytes
              </span>
            </div>

            <div className="mb-8 max-w-4xl mx-auto">
              <h1 className="text-display-md md:text-display-lg font-bold text-ink leading-tight">
                Building Innovative Software That Powers Business Growth
              </h1>
            </div>

            <p className="text-lg md:text-xl text-ink/50 max-w-3xl mx-auto mb-12 leading-relaxed" style={{ opacity: 0, filter: 'blur(12px)' }}>
              KeyBytes is a technology company specializing in custom software development, embedded device integration, and cloud hosting solutions. We partner with startups, SMEs, and enterprises to transform ideas into secure, scalable, and high-performance digital products.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4" style={{ opacity: 0, filter: 'blur(12px)' }}>
              <a href="#pipeline" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-ink hover:bg-ink/90 rounded-full transition-colors duration-200">
                Learn Our Story
              </a>
              <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-ink/60 border border-ink/10 hover:border-ink/20 hover:text-ink rounded-full transition-all duration-200">
                Meet Our Team
              </Link>
            </div>
          </div>
        </section>

        {/* PIPELINE 7 STAGES */}
        <section id="pipeline" className="py-24 md:py-32 border-b border-rule">
          <div className="section-padding max-container">
            <div className="text-center mb-16 md:mb-20">
              <div className="mb-4" style={{ opacity: 0, transform: 'scale(0.8)' }}>
                <p className="text-electric text-sm font-medium tracking-wider uppercase">Our Journey</p>
              </div>
              <h2 className="text-display-md md:text-display-lg font-bold text-ink mb-6">From Vision to Innovation</h2>
              <p className="text-lg md:text-xl text-ink/50 max-w-3xl mx-auto leading-relaxed" style={{ opacity: 0, filter: 'blur(12px)' }}>
                Our journey reflects a commitment to innovation, quality, and customer success. From understanding your vision to delivering reliable software solutions, every stage is focused on creating long-term value.
              </p>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 lg:gap-3">
                {[
                  { num: '01', title: 'Discovery', sub: 'Understanding client goals, business requirements, and project objectives', color: '#f59e0b' },
                  { num: '02', title: 'Planning', sub: 'Defining the project roadmap, technology stack, and development strategy', color: '#3b82f6' },
                  { num: '03', title: 'Design', sub: 'Creating intuitive UI/UX designs and scalable system architecture', color: '#8b5cf6' },
                  { num: '04', title: 'Development', sub: 'Building secure, scalable, and high-performance software solutions', color: '#22d3ee' },
                  { num: '05', title: 'Testing', sub: 'Ensuring quality, security, and performance through comprehensive testing', color: '#10b981' },
                  { num: '06', title: 'Deployment', sub: 'Launching applications with reliable cloud infrastructure and minimal downtime', color: '#ec4899' },
                  { num: '07', title: 'Support', sub: 'Providing continuous maintenance, updates, and technical support after launch', color: '#f97316' },
                ].map((st) => (
                  <div key={st.num} className="group relative flex flex-col items-center text-center" style={{ opacity: 0, transform: 'translateY(24px)' }}>
                    <div
                      className="relative z-10 w-[84px] h-[84px] rounded-xl flex items-center justify-center mb-5 border transition-all duration-500 group-hover:scale-105 group-hover:shadow-lg"
                      style={{ backgroundColor: `${st.color}08`, borderColor: `${st.color}20` }}
                    >
                      <span className="text-[28px] font-bold font-mono tracking-tight" style={{ color: st.color }}>
                        {st.num}
                      </span>
                    </div>
                    <h3 className="text-[15px] font-semibold text-ink mb-1.5">{st.title}</h3>
                    <p className="text-[12px] text-ink/40 leading-relaxed max-w-[140px]">{st.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics */}
            <div className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-black/[0.04] rounded-3xl overflow-hidden border border-black/[0.06]">
              <div className="p-8 md:p-10 text-center bg-white" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <div className="text-display-md font-bold mb-2">
                  <span className="gradient-text" style={{ filter: 'blur(10px)', opacity: 0 }}>7+</span>
                </div>
                <div className="text-sm text-ink/40">Development Stages</div>
              </div>
              <div className="p-8 md:p-10 text-center bg-white" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <div className="text-display-md font-bold mb-2">
                  <span className="gradient-text" style={{ filter: 'blur(10px)', opacity: 0 }}>100+</span>
                </div>
                <div className="text-sm text-ink/40">Projects Delivered</div>
              </div>
              <div className="p-8 md:p-10 text-center bg-white" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <div className="text-display-md font-bold mb-2">
                  <span className="gradient-text" style={{ filter: 'blur(10px)', opacity: 0 }}>5+</span>
                </div>
                <div className="text-sm text-ink/40">Core Services</div>
              </div>
              <div className="p-8 md:p-10 text-center bg-white" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <div className="text-display-md font-bold mb-2">
                  <span className="gradient-text" style={{ filter: 'blur(10px)', opacity: 0 }}>99.9%</span>
                </div>
                <div className="text-sm text-ink/40">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </section>

        {/* EVENT-DRIVEN TRIGGERS */}
        <section className="py-24 md:py-32 border-b border-rule">
          <div className="section-padding max-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <div className="mb-6" style={{ opacity: 0, transform: 'scale(0.8)' }}>
                  <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase rounded-full px-4 py-1.5 text-amber-600 bg-amber-50 border border-amber-200">
                    How We Work
                  </span>
                </div>
                <h2 className="text-display-sm font-bold text-ink mb-6">
                  From Idea to Deployment, We Deliver with Excellence.
                </h2>
                <p className="text-lg text-ink/50 leading-relaxed mb-10" style={{ opacity: 0, filter: 'blur(12px)' }}>
                  Our structured development process ensures every project is planned, designed, developed, tested, and deployed efficiently while maintaining transparency and quality at every stage.
                </p>

                <div className="space-y-3">
                  {[
                    'Requirement analysis and project planning',
                    'Modern UI/UX design and scalable architecture',
                    'Agile development with regular progress updates',
                    'Thorough testing and seamless deployment',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 py-2.5 border-l-2 pl-5 border-amber-400">
                      <span className="text-[15px] font-medium text-ink/70">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#f8f8f8] rounded-3xl border border-black/[0.06] p-6 md:p-8" style={{ opacity: 0, transform: 'translateY(24px)' }}>
                <div className="space-y-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-ink/25">Project Progress</div>
                  <div className="bg-white rounded-xl p-4 border border-black/[0.04] mb-3">
                    <div className="text-[13px] font-semibold text-ink/80 mb-1">Status</div>
                    <div className="text-[12px] text-emerald-600 font-medium">Development in Progress</div>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    <div className="bg-white rounded-xl p-4 border border-black/[0.04] flex items-center gap-3">
                      <div className="text-xl">💬</div>
                      <div className="flex-1">
                        <div className="text-[12px] font-semibold text-ink/70">Requirement Analysis</div>
                        <div className="text-[10px] text-ink/30 mt-0.5">Project Discussion</div>
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-black/[0.04] flex items-center gap-3">
                      <div className="text-xl">🔗</div>
                      <div className="flex-1">
                        <div className="text-[12px] font-semibold text-ink/70">UI/UX Design</div>
                        <div className="text-[10px] text-ink/30 mt-0.5">Prototype Ready</div>
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-black/[0.04] flex items-center gap-3">
                      <div className="text-xl">📅</div>
                      <div className="flex-1">
                        <div className="text-[12px] font-semibold text-ink/70">Development</div>
                        <div className="text-[10px] text-ink/30 mt-0.5">Implementation Phase</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-3 rounded-xl p-4 border border-emerald-200 bg-emerald-50/50">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-[13px] font-semibold text-emerald-700">Project Successfully Delivered</span>
                    <span className="text-[10px] text-ink/30 font-mono ml-auto">On Schedule</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OUR COMMITMENT */}
        <section className="py-24 md:py-32 border-b border-rule">
          <div className="section-padding max-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <div className="mb-6">
                  <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase rounded-full px-4 py-1.5 text-emerald-600 bg-emerald-50 border border-emerald-200">
                    Our Commitment
                  </span>
                </div>
                <h2 className="text-display-sm font-bold text-ink mb-6">
                  Quality, Security, and Client Satisfaction.
                </h2>
                <p className="text-lg text-ink/50 leading-relaxed mb-10">
                  Every solution we deliver undergoes careful planning, code reviews, quality assurance, and security validation to ensure reliable, scalable, and high-performing software.
                </p>

                <div className="space-y-3">
                  {[
                    'Comprehensive quality assurance',
                    'Secure development best practices',
                    'Transparent communication throughout the project',
                    'Ongoing maintenance and technical support',
                  ].map((g, i) => (
                    <div key={i} className="flex items-center gap-4 py-2.5 border-l-2 pl-5 border-emerald-500">
                      <span className="text-[15px] font-medium text-ink/70">{g}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quality Card */}
              <div className="bg-[#f8f8f8] rounded-3xl border border-black/[0.06] p-6 md:p-8">
                <div className="space-y-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-ink/25">Quality Standards</div>
                  <div className="bg-white rounded-xl p-5 border border-black/[0.04] space-y-4">
                    <div>
                      <div className="text-[14px] font-semibold text-ink/80">Code Review & Testing</div>
                      <div className="text-[11px] text-ink/30 mt-1 flex items-center gap-3">
                        <span>Security Validated</span>
                        <span>·</span>
                        <span className="text-emerald-600 font-medium">Approved</span>
                      </div>
                    </div>
                    <div className="pt-2">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span className="text-[12px] text-ink/50">Code Quality: Excellent</span>
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span className="text-[12px] text-ink/50">Security: Validated</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span className="text-[12px] text-ink/50">Performance: Optimized</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA BOTTOM */}
        <section className="py-24 md:py-36 bg-surface text-center">
          <div className="section-padding max-container">
            <h2 className="text-display-md font-bold text-ink mb-6">Let's Build Your Next Project</h2>
            <p className="text-xl text-ink/50 max-w-xl mx-auto mb-10">
              Partner with KeyBytes to transform your ideas into powerful web, mobile, desktop, embedded, and cloud solutions tailored to your business goals.
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-ink hover:bg-ink/90 rounded-full transition-colors">
                Start Your Project
              </Link>
              <Link to="/agents" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-ink border border-ink/20 hover:border-ink/40 rounded-full transition-colors">
                View Our Services
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}