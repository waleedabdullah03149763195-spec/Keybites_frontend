import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useMotionEngine } from '../hooks/useMotionEngine'

export default function Home() {
  useMotionEngine()

  return (
    <div className="bg-white text-ink min-h-screen font-sans overflow-x-hidden">
      <Header />

      <main className="min-h-screen">
        {/* HERO SECTION */}
        <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2 border-b border-rule">
          {/* Left Hero Column */}
          <div className="relative flex flex-col justify-between p-6 md:p-12 xl:p-16 min-h-[60vh] lg:min-h-screen border-b lg:border-b-0 lg:border-r border-rule bg-white">
            <div className="h-16 lg:h-20" />

            <div className="py-8 lg:py-0">
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-ink leading-tight">
                <span className="block">
                  <span className="block overflow-hidden pb-[0.15em]">
                    <span className="block" style={{ transform: 'none' }}>
                      Building Software
                    </span>
                  </span>
                  <span className="block overflow-hidden pb-[0.15em]">
                    <span className="block" style={{ transform: 'none' }}>
                      That Powers
                    </span>
                  </span>
                  <span className="block overflow-hidden pb-[0.15em]">
                    <span className="block" style={{ transform: 'none' }}>
                      Your Business
                    </span>
                  </span>
                </span>
              </h1>
            </div>

            <div className="pb-8 lg:pb-12">
              <p className="text-lg lg:text-xl text-ink/50 max-w-md leading-relaxed mb-8" style={{ opacity: 0, transform: 'translateY(20px)' }}>
                Scalable, secure, and innovative solutions tailored to your business.
              </p>

              <div className="flex items-center gap-4" style={{ opacity: 0, transform: 'translateY(15px)' }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-between gap-6 rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-300 group bg-ink text-white hover:bg-ink/90"
                >
                  <span>Get Free Consultation</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>

                <Link
                  to="/platform"
                  className="inline-flex items-center justify-between gap-6 rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-300 group border border-ink/20 text-ink hover:border-ink/40"
                >
                  <span>Explore</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Hero Video Column */}
          <div className="relative overflow-hidden min-h-[50vh] lg:min-h-0 bg-ink">
            <div className="absolute inset-0" style={{ clipPath: 'inset(50% 50% 50% 50% round 24px)' }}>
              <div className="absolute inset-0" style={{ transform: 'scale(1.3)' }}>
                <video autoPlay loop muted playsInline preload="auto" className="absolute inset-0 w-full h-full object-cover" src="/hero-video.mp4" />
              </div>
            </div>

            <div className="absolute inset-0 pointer-events-none z-10">
              <div className="flex justify-between items-center px-6 lg:px-8 h-14 border-b border-white/15" style={{ opacity: 0, transform: 'translateY(-10px)' }}>
                <span className="text-xs font-mono text-white/80 uppercase tracking-[0.2em]">Platform</span>
                <span className="text-xs font-mono text-white/80 uppercase tracking-[0.2em]">Est. 2025</span>
              </div>

              <div className="absolute top-14 bottom-14 left-1/2 w-px bg-white/15 origin-top" style={{ transform: 'scaleY(0)' }} />
              <div className="absolute top-1/2 left-0 right-0 h-px bg-white/15 origin-left" style={{ transform: 'scaleX(0)' }} />

              <div className="absolute bottom-0 left-0 right-0 h-14 border-t border-white/15 flex items-center justify-center">
                <span className="text-xs font-mono text-white/60 uppercase tracking-[0.3em]" style={{ opacity: 0, transform: 'translateY(10px)' }}>
                  Keybites
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* IMAGE WIPE FEATURE SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-2 border-b border-rule">
          <div style={{ clipPath: 'inset(0 100% 0 0)' }}>
            <div className="relative min-h-[50vh] lg:min-h-[90vh] border-b lg:border-b-0 lg:border-r border-rule overflow-hidden">
              <div className="absolute inset-0" style={{ transform: 'scale(1.15)' }}>
                <img
                  alt="Adaptive intelligence and control graphic"
                  className="object-cover w-full h-full absolute inset-0"
                  src="/adaptive-control.png"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent animate-gradient" />
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex-1 flex flex-col justify-center p-8 md:p-12 xl:p-16">
              <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <h2 className="text-display-md font-bold text-ink mb-8">
                  <span className="block">
                    <span className="block overflow-hidden pb-[0.15em]">
                      <span className="block" style={{ transform: 'translateY(120%)' }}>
                        Custom Software Solutions
                      </span>
                    </span>
                    <span className="block overflow-hidden pb-[0.15em]">
                      <span className="block" style={{ transform: 'translateY(120%)' }}>
                        Built for Growth
                      </span>
                    </span>
                  </span>
                </h2>
              </div>

              <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <p className="text-lg text-ink/50 leading-relaxed max-w-lg">Scalable, secure, and innovative solutions tailored to your business.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-rule">
              <div className="border-b sm:border-b-0 sm:border-r border-rule" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <div className="p-8 md:p-10 flex flex-col justify-between min-h-[280px]">
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xs font-mono text-ink uppercase tracking-[0.2em]">Software Development</h3>
                      <span className="w-2 h-2 bg-ink" />
                    </div>
                    <p className="text-sm text-ink/50 leading-relaxed">
                      We develop custom Web, Mobile, Desktop, and Embedded applications that help businesses streamline operations and accelerate growth.
                    </p>
                  </div>
                  <div className="mt-8">
                    <Link
                      to="/platform"
                      className="inline-flex items-center justify-between gap-6 rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-300 group border border-ink/20 text-ink hover:border-ink/40"
                    >
                      <span>Learn More</span>
                      <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>

              <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <div className="p-8 md:p-10 flex flex-col justify-between min-h-[280px]">
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xs font-mono text-ink uppercase tracking-[0.2em]">Cloud Hosting</h3>
                      <span className="w-2 h-2 bg-ink" />
                    </div>
                    <p className="text-sm text-ink/50 leading-relaxed">
                      Reliable, secure, and scalable cloud hosting solutions designed to keep your applications fast, available, and protected.
                    </p>
                  </div>
                  <div className="mt-8">
                    <Link
                      to="/agents"
                      className="inline-flex items-center justify-between gap-6 rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-300 group border border-ink/20 text-ink hover:border-ink/40"
                    >
                      <span>Learn More</span>
                      <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ARCHITECTURE SECTION */}
        <section className="border-b border-rule bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 md:p-12 xl:p-16 flex flex-col justify-center min-h-[60vh] border-b lg:border-b-0 lg:border-r border-rule">
              <div className="space-y-12">
                <div>
                  <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                    <span className="text-[10px] font-mono text-ink/30 uppercase tracking-[0.2em] block mb-6">Architecture</span>
                  </div>
                  <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                    <h2 className="text-display-md font-bold text-ink">
                      <span className="block">
                        <span className="block overflow-hidden pb-[0.15em]">
                          <span className="block" style={{ transform: 'none' }}>
                            Why Choose
                          </span>
                        </span>
                        <span className="block overflow-hidden pb-[0.15em]">
                          <span className="block" style={{ transform: 'none' }}>
                            KeyBytes
                          </span>
                        </span>
                      </span>
                    </h2>
                  </div>
                </div>

                <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <p className="text-lg text-ink/50 leading-relaxed max-w-[550px]">
                    We deliver high-quality software development and cloud hosting solutions with a focus on innovation, performance, security, and long-term business success.
                  </p>
                </div>
              </div>
            </div>

            {/* Architecture Stack Steps */}
            <div className="relative flex items-center justify-center p-8 md:p-12 xl:p-16">
              <div className="w-full max-w-sm space-y-0">
                {[
                  { num: '01', title: 'Professional Development', sub: 'Custom Web, Mobile, Desktop, and Embedded Solutions', color: '#3b82f6', icon: 'M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z' },
                  { num: '02', title: 'Scalable Solutions', sub: 'Applications designed to grow with your business', color: '#8b5cf6', icon: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z' },
                  { num: '03', title: 'Secure Cloud Hosting', sub: 'Reliable, secure, and high-performance hosting services', color: '#f59e0b', icon: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z' },
                  { num: '04', title: 'Trusted Partnership', sub: 'Dedicated support and long-term technology solutions', color: '#10b981', icon: 'M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125' },
                  { num: '05', title: 'Business-Focused Results', sub: 'Technology solutions that improve efficiency and drive growth', color: '#ec4899', icon: 'M11.42 15.17l-5.384 3.217 1.03-5.985L2.25 7.86l6.01-.873L11.42 1.5l3.18 5.487 6.01.873-4.816 4.542 1.03 5.985z' },
                ].map((item, idx) => (
                  <div key={item.num} style={{ opacity: 0, transform: 'translateY(40px)' }}>
                    <div className="relative">
                      {idx > 0 && (
                        <div className="flex justify-center -mt-px">
                          <div className="w-px h-6 bg-ink/10" />
                        </div>
                      )}
                      <div className="group relative flex items-center gap-4 rounded-3xl border border-ink/[0.08] bg-white p-5 hover:border-ink/20 transition-all duration-300">
                        <div
                          className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300"
                          style={{
                            backgroundColor: `${item.color}12`,
                            border: `1px solid ${item.color}25`,
                            color: item.color,
                          }}
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-ink">{item.title}</p>
                          <p className="text-xs text-ink/40 mt-0.5">{item.sub}</p>
                        </div>
                        <span className="text-[10px] font-mono text-ink/20 tabular-nums">{item.num}</span>
                      </div>
                    </div>
                  </div>
                ))}

                <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <div className="flex items-center justify-end gap-3 mt-6 pt-6 border-t border-ink/[0.06]">
                    <div className="text-right">
                      <p className="text-[10px] font-mono text-ink/30 uppercase tracking-[0.15em]">Keybites Architecture</p>
                      <p className="text-[10px] font-mono text-ink/20 uppercase tracking-[0.15em]">Version 1.0</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES SECTION WITH ANIMATED METRICS */}
        <section className="border-b border-rule">
          <div className="p-8 md:p-12 xl:p-16 border-b border-rule">
            <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
              <span className="text-xs font-mono text-ink/40 uppercase tracking-[0.3em] block mb-4">Our Expertise</span>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <h2 className="text-display-md font-bold text-ink">
                  <span className="block">
                    <span className="block overflow-hidden pb-[0.15em]">
                      <span className="block" style={{ transform: 'translateY(120%)' }}>
                        Technologies &
                      </span>
                    </span>
                    <span className="block overflow-hidden pb-[0.15em]">
                      <span className="block" style={{ transform: 'translateY(120%)' }}>
                        Solutions
                      </span>
                    </span>
                  </span>
                </h2>
              </div>
              <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <p className="text-base text-ink/50 leading-relaxed max-w-md lg:text-right">
                  We deliver reliable software solutions using modern technologies and industry best practices.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Card 1: Web Development */}
            <div className="lg:col-span-6 border-b lg:border-r border-rule relative flex flex-col group">
              <div className="relative z-20 p-6 md:p-8">
                <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <h3 className="text-lg md:text-xl font-bold text-ink mb-1.5">Web Development</h3>
                </div>
                <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <p className="text-sm text-ink/40 leading-relaxed max-w-sm">Responsive, secure, and scalable websites and web applications.</p>
                </div>
              </div>
              <div className="relative z-10 flex-1">
                <div className="w-full h-full flex items-center justify-center px-8 py-12 md:py-16">
                  <div className="flex items-center gap-10 w-full max-w-[440px]">
                    <div className="flex-shrink-0" style={{ opacity: 0, transform: 'translateX(-12px)' }}>
                      <span className="text-[110px] md:text-[130px] font-bold text-ink leading-none tracking-tight block" style={{ filter: 'blur(10px)', opacity: 0 }}>
                        3
                      </span>
                      <span className="text-[18px] md:text-[20px] text-ink/20 font-semibold tracking-tight block -mt-2">Projects</span>
                      <div className="flex items-center gap-1.5 mt-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span className="text-[12px] text-ink/30">3 Completed</span>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0 space-y-5" style={{ opacity: 0, transform: 'translateX(12px)' }}>
                      {[
                        { label: 'Web Apps', color: '#3b82f6', pct: '72%' },
                        { label: 'Mobile Apps', color: '#8b5cf6', pct: '38%' },
                        { label: 'Desktop Apps', color: '#10b981', pct: '100%' },
                        { label: 'Cloud Hosting', color: '#f59e0b', pct: '56%' },
                      ].map((bar) => (
                        <div key={bar.label}>
                          <div className="flex items-center justify-between mb-1.5">
                            <div className="flex items-center gap-2">
                              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: bar.color }} />
                              <span className="text-[12px] font-medium text-ink/50">{bar.label}</span>
                            </div>
                            <span className="text-[10px] text-ink/20 font-mono">{bar.pct}</span>
                          </div>
                          <div className="h-2 bg-ink/[0.04] rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{ backgroundColor: bar.color, opacity: 0.6, width: '0px' }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Mobile Development */}
            <div className="lg:col-span-6 border-b border-rule relative flex flex-col group">
              <div className="relative z-20 p-6 md:p-8">
                <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <h3 className="text-lg md:text-xl font-bold text-ink mb-1.5">Mobile Development</h3>
                </div>
                <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <p className="text-sm text-ink/40 leading-relaxed max-w-sm">Native and cross-platform mobile applications for Android and iOS.</p>
                </div>
              </div>
              <div className="relative z-10 flex-1">
                <div className="w-full h-full flex items-center justify-center px-8 py-12 md:py-16">
                  <div className="flex items-center gap-10 w-full max-w-[440px]">
                    <div className="flex-shrink-0" style={{ opacity: 0, transform: 'translateX(-12px)' }}>
                      <span className="text-[110px] md:text-[130px] font-bold text-ink leading-none tracking-tight block">
                        <span style={{ filter: 'blur(10px)', opacity: 0 }}>94</span>
                        <span className="text-[62px] md:text-[73px] text-ink/30">%</span>
                      </span>
                      <span className="text-[14px] text-ink/30 block mt-1">Project Success</span>
                    </div>

                    <div className="flex-1 min-w-0 space-y-5" style={{ opacity: 0, transform: 'translateX(12px)' }}>
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[12px] font-medium text-ink/50">Web</span>
                          <span className="text-[10px] text-ink/20 font-mono">128 docs</span>
                        </div>
                        <div className="h-2 bg-ink/[0.04] rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ backgroundColor: '#8b5cf6', opacity: 0.5, width: '0px' }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[12px] font-medium text-ink/50">Mobile</span>
                          <span className="text-[10px] text-ink/20 font-mono">24 active</span>
                        </div>
                        <div className="h-2 bg-ink/[0.04] rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ backgroundColor: '#3b82f6', opacity: 0.5, width: '0px' }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[12px] font-medium text-ink/50">Cloud</span>
                          <span className="text-[10px] text-ink/20 font-mono">3 agents</span>
                        </div>
                        <div className="h-2 bg-ink/[0.04] rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ backgroundColor: '#10b981', opacity: 0.5, width: '0px' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Desktop Applications */}
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-rule relative flex flex-col group">
              <div className="relative z-20 p-6 md:p-8">
                <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <h3 className="text-lg md:text-xl font-bold text-ink mb-1.5">Desktop Applications</h3>
                </div>
                <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <p className="text-sm text-ink/40 leading-relaxed max-w-sm">Powerful desktop software built for performance and productivity.</p>
                </div>
              </div>
              <div className="relative z-10 flex-1">
                <div className="w-full h-full flex flex-col justify-center px-6 md:px-8 pb-6 pt-0">
                  <div className="flex items-center gap-2 mb-6" style={{ opacity: 0, transform: 'translateY(-6px)' }}>
                    <div className="flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-full">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span className="text-[12px] text-emerald-600 font-bold">
                        <span style={{ filter: 'blur(10px)', opacity: 0 }}>0% Client Satisfaction</span>
                      </span>
                    </div>
                    <span className="text-[11px] text-ink/20 font-mono">5 steps · 4,291 tokens</span>
                  </div>

                  <div className="space-y-0">
                    {[
                      { step: 'Planning', time: '120ms', sub: 'analysis + recommendation' },
                      { step: 'Design', time: '45ms', sub: 'Multi-step chain' },
                      { step: 'Development', time: '340ms', sub: '4 sources, 12 docs' },
                      { step: 'Testing', time: '1.2s', sub: 'Pricing elasticity' },
                      { step: 'Deployment', time: '—', sub: 'Waiting' },
                    ].map((st, i) => (
                      <div key={st.step} className="flex items-stretch gap-4" style={{ opacity: 0, transform: 'translateX(-8px)' }}>
                        <div className="flex flex-col items-center flex-shrink-0 w-10">
                          <div className={`w-10 h-10 flex items-center justify-center rounded-2xl ${i < 3 ? 'bg-emerald-50' : i === 3 ? 'bg-blue-50' : 'bg-ink/[0.03]'}`}>
                            {i < 3 ? (
                              <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            ) : i === 3 ? (
                              <div className="w-3 h-3 rounded-full bg-blue-500" />
                            ) : (
                              <div className="w-2.5 h-2.5 rounded-full bg-ink/10" />
                            )}
                          </div>
                          {i < 4 && <div className="w-px flex-1 my-1 bg-ink/[0.08]" />}
                        </div>
                        <div className="flex-1 min-w-0 pb-5">
                          <div className="flex items-center justify-between">
                            <span className={`text-[15px] font-semibold ${i === 4 ? 'text-ink/25' : 'text-ink'}`}>{st.step}</span>
                            <span className={`text-[11px] font-mono ${i === 4 ? 'text-ink/10' : 'text-ink/20'}`}>{st.time}</span>
                          </div>
                          <p className={`text-[12px] mt-0.5 ${i === 4 ? 'text-ink/15' : 'text-ink/35'}`}>{st.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4: Cloud Hosting */}
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-rule relative flex flex-col group">
              <div className="relative z-20 p-6 md:p-8">
                <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <h3 className="text-lg md:text-xl font-bold text-ink mb-1.5">Cloud Hosting</h3>
                </div>
                <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <p className="text-sm text-ink/40 leading-relaxed max-w-sm">Secure, scalable, and high-performance cloud hosting solutions.</p>
                </div>
              </div>
              <div className="relative z-10 flex-1">
                <div className="w-full h-full flex flex-col items-center justify-center px-6 pb-6 pt-0 text-center">
                  <div className="mb-5" style={{ opacity: 0, transform: 'scale(0.8)' }}>
                    <div className="w-[72px] h-[72px] bg-emerald-50 border border-emerald-100 flex items-center justify-center mx-auto rounded-2xl">
                      <svg className="w-9 h-9 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                      </svg>
                    </div>
                  </div>

                  <div className="flex gap-2 mb-6" style={{ opacity: 0, transform: 'translateY(8px)' }}>
                    <span className="text-[13px] font-bold px-4 py-2 border rounded-full border-emerald-200 bg-emerald-50 text-emerald-700">Responsive</span>
                    <span className="text-[13px] font-bold px-4 py-2 border rounded-full border-blue-200 bg-blue-50 text-blue-700">Secure</span>
                    <span className="text-[13px] font-bold px-4 py-2 border rounded-full border-violet-200 bg-violet-50 text-violet-700">Scalable</span>
                  </div>

                  <div style={{ opacity: 0, transform: 'scale(0.9)' }}>
                    <span className="text-[83px] md:text-[94px] font-bold text-ink leading-none tracking-tight">
                      <span style={{ filter: 'blur(10px)', opacity: 0 }}>0</span>
                      <span className="text-[47px] md:text-[52px] text-ink/30">%</span>
                    </span>
                  </div>
                  <p className="text-base text-ink/40 mt-2" style={{ opacity: 0 }}>
                    uptime guarantee
                  </p>

                  <div className="flex items-center gap-1.5 mt-5 text-ink/20" style={{ opacity: 0 }}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                    </svg>
                    <span className="text-[12px] font-mono">AES-256 encryption</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 5: Business-Focused Results */}
            <div className="lg:col-span-4 relative flex flex-col group">
              <div className="relative z-20 p-6 md:p-8">
                <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <h3 className="text-lg md:text-xl font-bold text-ink mb-1.5">Business-Focused Results</h3>
                </div>
                <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <p className="text-sm text-ink/40 leading-relaxed max-w-sm">Technology solutions that improve efficiency and drive growth.</p>
                </div>
              </div>
              <div className="relative z-10 flex-1">
                <div className="w-full h-full flex flex-col items-center justify-center px-6 pb-6 pt-0">
                  <div className="grid grid-cols-3 gap-x-8 gap-y-6" style={{ opacity: 0, transform: 'translateY(12px)' }}>
                    {[
                      {
                        name: 'Slack',
                        svg: <svg viewBox="0 0 2447.6 2452.5" className="w-full h-full"><g clipRule="evenodd" fillRule="evenodd"><path d="m897.4 0c-135.3.1-244.8 109.9-244.7 245.2-.1 135.3 109.5 245.1 244.8 245.2h244.8v-245.1c.1-135.3-109.5-245.1-244.9-245.3.1 0 .1 0 0 0m0 654h-652.6c-135.3.1-244.9 109.9-244.8 245.2-.2 135.3 109.4 245.1 244.7 245.3h652.7c135.3-.1 244.9-109.9 244.8-245.2.1-135.4-109.5-245.2-244.8-245.3z" fill="#36c5f0"/><path d="m2447.6 899.2c.1-135.3-109.5-245.1-244.8-245.2-135.3.1-244.9 109.9-244.8 245.2v245.3h244.8c135.3-.1 244.9-109.9 244.8-245.3zm-652.7 0v-654c.1-135.2-109.4-245-244.7-245.2-135.3.1-244.9 109.9-244.8 245.2v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.3z" fill="#2eb67d"/><path d="m1550.1 2452.5c135.3-.1 244.9-109.9 244.8-245.2.1-135.3-109.5-245.1-244.8-245.2h-244.8v245.2c-.1 135.2 109.5 245 244.8 245.2zm0-654.1h652.7c135.3-.1 244.9-109.9 244.8-245.2.2-135.3-109.4-245.1-244.7-245.3h-652.7c-135.3.1-244.9 109.9-244.8 245.2-.1 135.4 109.4 245.2 244.7 245.3z" fill="#ecb22e"/><path d="m0 1553.2c-.1 135.3 109.5 245.1 244.8 245.2 135.3-.1 244.9-109.9 244.8-245.2v-245.2h-244.8c-135.3.1-244.9 109.9-244.8 245.2zm652.7 0v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.2v-653.9c.2-135.3-109.4-245.1-244.7-245.3-135.4 0-244.9 109.8-244.8 245.1 0 0 0 .1 0 0" fill="#e01e5a"/></g></svg>
                      },
                      {
                        name: 'GitHub',
                        svg: <svg viewBox="0 0 1024 1024" className="w-full h-full"><path fillRule="evenodd" clipRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z" transform="scale(64)" fill="#181717"/></svg>
                      },
                      {
                        name: 'Notion',
                        svg: <svg viewBox="0 0 256 268" className="w-full h-full" preserveAspectRatio="xMidYMid"><path fill="#FFF" d="M16.092 11.538 164.09.608c18.179-1.56 22.85-.508 34.28 7.801l47.243 33.282C253.406 47.414 256 48.975 256 55.207v182.527c0 11.439-4.155 18.205-18.696 19.24L65.44 267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826 213.814C2.586 205.487 0 199.254 0 191.97V29.726c0-9.352 4.155-17.153 16.092-18.188Z"/><path d="M164.09.608 16.092 11.538C4.155 12.573 0 20.374 0 29.726v162.245c0 7.284 2.585 13.516 8.826 21.843l34.789 45.237c5.715 7.284 10.912 8.844 21.825 8.327l171.864-10.404c14.532-1.035 18.696-7.801 18.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37 8.409C186.94.1 182.27-.952 164.09.608ZM69.327 52.22c-14.033.945-17.216 1.159-25.186-5.323L23.876 30.778c-2.06-2.086-1.026-4.69 4.163-5.207l142.274-10.395c11.947-1.043 18.17 3.12 22.842 6.758l24.401 17.68c1.043.525 3.638 3.637.517 3.637L71.146 52.095l-1.819.125Zm-16.36 183.954V81.222c0-6.767 2.077-9.887 8.3-10.413L230.02 60.93c5.724-.517 8.31 3.12 8.31 9.879v153.917c0 6.767-1.044 12.49-10.387 13.008l-161.487 9.361c-9.343.517-13.489-2.594-13.489-10.921ZM212.377 89.53c1.034 4.681 0 9.362-4.681 9.897l-7.783 1.542v114.404c-6.758 3.637-12.981 5.715-18.18 5.715-8.308 0-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1 3.646s0 9.362-12.989 9.362l-35.814 2.077c-1.043-2.086 0-7.284 3.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.043-5.733 3.111-9.896 8.3-10.404l38.426-2.585 52.958 81.113v-71.76l-13.498-1.552c-1.043-5.733 3.111-9.896 8.3-10.404l35.84-2.087Z"/></svg>
                      },
                      {
                        name: 'Linear',
                        svg: <svg viewBox="0 0 100 100" className="w-full h-full" fill="none"><path fill="#5E6AD2" d="M1.225 61.523c-.222-.949.908-1.546 1.597-.857l36.512 36.512c.69.69.092 1.82-.857 1.597-18.425-4.323-32.93-18.827-37.252-37.252ZM.002 46.889a.99.99 0 0 0 .29.76L52.35 99.71c.201.2.478.307.76.29 2.37-.149 4.695-.46 6.963-.927.765-.157 1.03-1.096.478-1.648L2.576 39.448c-.552-.551-1.491-.286-1.648.479a50.067 50.067 0 0 0-.926 6.962ZM4.21 29.705a.988.988 0 0 0 .208 1.1l64.776 64.776c.289.29.726.375 1.1.208a49.908 49.908 0 0 0 5.185-2.684.981.981 0 0 0 .183-1.54L8.436 24.336a.981.981 0 0 0-1.541.183 49.896 49.896 0 0 0-2.684 5.185Zm8.448-11.631a.986.986 0 0 1-.045-1.354C21.78 6.46 35.111 0 49.952 0 77.592 0 100 22.407 100 50.048c0 14.84-6.46 28.172-16.72 37.338a.986.986 0 0 1-1.354-.045L12.659 18.074Z"/></svg>
                      },
                      {
                        name: 'Gmail',
                        svg: <svg viewBox="0 49.4 512 399.42" className="w-full h-full"><g fill="none" fillRule="evenodd"><g fillRule="nonzero"><path fill="#4285f4" d="M34.91 448.818h81.454V251L0 163.727V413.91c0 19.287 15.622 34.91 34.91 34.91z"/><path fill="#34a853" d="M395.636 448.818h81.455c19.287 0 34.909-15.622 34.909-34.909V163.727L395.636 251z"/><path fill="#fbbc04" d="M395.636 99.727V251L512 163.727v-46.545c0-43.142-49.25-67.782-83.782-41.891z"/></g><path fill="#ea4335" d="M116.364 251V99.727L256 204.455 395.636 99.727V251L256 355.727z"/><path fill="#c5221f" fillRule="nonzero" d="M0 117.182v46.545L116.364 251V99.727L83.782 75.291C49.25 49.4 0 74.04 0 117.18z"/></g></svg>
                      },
                      {
                        name: 'Figma',
                        svg: <svg viewBox="0 0 54 80" className="w-full h-full" fill="none"><g clipPath="url(#figma-home-clip)"><path d="M13.3333 80.0002C20.6933 80.0002 26.6667 74.0268 26.6667 66.6668V53.3335H13.3333C5.97333 53.3335 0 59.3068 0 66.6668C0 74.0268 5.97333 80.0002 13.3333 80.0002Z" fill="#0ACF83"/><path d="M0 39.9998C0 32.6398 5.97333 26.6665 13.3333 26.6665H26.6667V53.3332H13.3333C5.97333 53.3332 0 47.3598 0 39.9998Z" fill="#A259FF"/><path d="M0 13.3333C0 5.97333 5.97333 0 13.3333 0H26.6667V26.6667H13.3333C5.97333 26.6667 0 20.6933 0 13.3333Z" fill="#F24E1E"/><path d="M26.6667 0H40.0001C47.3601 0 53.3334 5.97333 53.3334 13.3333C53.3334 20.6933 47.3601 26.6667 40.0001 26.6667H26.6667V0Z" fill="#FF7262"/><path d="M53.3334 39.9998C53.3334 47.3598 47.3601 53.3332 40.0001 53.3332C32.6401 53.3332 26.6667 47.3598 26.6667 39.9998C26.6667 32.6398 32.6401 26.6665 40.0001 26.6665C47.3601 26.6665 53.3334 32.6398 53.3334 39.9998Z" fill="#1ABCFE"/></g><defs><clipPath id="figma-home-clip"><rect width="53.3333" height="80" fill="white"/></clipPath></defs></svg>
                      },
                    ].map((tool) => (
                      <div key={tool.name} className="flex flex-col items-center gap-2.5" style={{ opacity: 0, transform: 'scale(0.85)' }}>
                        <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center p-3 bg-ink/[0.03] rounded-2xl hover:bg-ink/[0.06] transition-colors">
                          {tool.svg}
                        </div>
                        <span className="text-[11px] font-medium text-ink/40">{tool.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 mt-8" style={{ opacity: 0 }}>
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-[12px] text-ink/30">Modern tech stack</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SPECIALIZED SERVICES SHOWCASE */}
        <section className="bg-surface text-ink">
          <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-rule">
            <div className="p-8 md:p-12 xl:p-16">
              <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-ink/50">Services</span>
                  <span className="w-2 h-2 bg-ink/20" />
                </div>
              </div>
              <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                <h2 className="text-display-md font-bold text-ink">
                  <span className="block">
                    <span className="block overflow-hidden pb-[0.15em]">
                      <span className="block" style={{ transform: 'translateY(120%)' }}>
                        Professional Software
                      </span>
                    </span>
                    <span className="block overflow-hidden pb-[0.15em]">
                      <span className="block" style={{ transform: 'translateY(120%)' }}>
                        Development Services
                      </span>
                    </span>
                  </span>
                </h2>
              </div>
            </div>
            <div className="hidden lg:block border-l border-rule" />
          </div>

          {[
            {
              num: '01',
              name: 'Web Development',
              title: 'Modern, responsive, and scalable web applications',
              desc: 'Modern, responsive, and scalable web applications tailored to your business needs.',
              img: '/autonomous-research.png',
            },
            {
              num: '02',
              name: 'Mobile App Development',
              title: 'Native and cross-platform mobile applications',
              desc: 'Native and cross-platform mobile applications built for performance and user experience.',
              img: '/design-agent.png',
            },
            {
              num: '03',
              name: 'Desktop Applications',
              title: 'Robust desktop software solutions',
              desc: 'Robust desktop software solutions designed for productivity, security, and efficiency.',
              img: '/sales-agent.png',
            },
            {
              num: '04',
              name: 'Embedded Systems Integration',
              title: 'Embedded software and hardware integration',
              desc: 'Embedded software and hardware integration for IoT devices and smart systems.',
              img: '/support-agent.png',
            },
            {
              num: '05',
              name: 'Cloud Hosting',
              title: 'Secure, scalable, and high-performance cloud hosting',
              desc: 'Secure, scalable, and high-performance cloud hosting solutions for modern applications.',
              img: '/automation-agent.png',
            },
          ].map((ag) => (
            <div
              key={ag.num}
              className="grid grid-cols-1 md:grid-cols-[100px_1fr_1fr] lg:grid-cols-[120px_1fr_1fr] border-b border-rule group hover:bg-surface-warm transition-colors duration-500"
              style={{ opacity: 0 }}
            >
              <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r border-rule flex items-start">
                <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <span className="text-sm font-mono text-ink/30">{ag.num} /</span>
                </div>
              </div>

              <div className="relative overflow-hidden border-b md:border-b-0 md:border-r border-rule min-h-[200px] md:min-h-[300px]">
                <div className="absolute inset-0" style={{ opacity: 0, transform: 'scale(1.1)' }}>
                  <img alt={ag.name} className="object-cover w-full h-full absolute inset-0" src={ag.img} />
                </div>
              </div>

              <div className="p-8 md:p-10 lg:p-12 flex flex-col justify-between min-h-[300px]">
                <div>
                  <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-ink/40 mb-4 block">{ag.name}</span>
                  </div>
                  <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                    <h3 className="text-display-sm font-bold text-ink mb-6">
                      <span className="block">
                        <span className="block overflow-hidden pb-[0.15em]">
                          <span className="block" style={{ transform: 'translateY(120%)' }}>
                            {ag.title}
                          </span>
                        </span>
                      </span>
                    </h3>
                  </div>
                  <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                    <p className="text-sm text-ink/60 leading-relaxed max-w-md">{ag.desc}</p>
                  </div>
                </div>

                <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <div className="mt-8">
                    <Link
                      to="/platform"
                      className="inline-flex items-center justify-between gap-6 rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-300 group bg-ink text-white hover:bg-ink/90"
                    >
                      <span>Learn more</span>
                      <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* STATS COUNTING STRIP */}
        <section className="py-16 md:py-20 border-b border-rule bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div style={{ opacity: 0, transform: 'translateY(20px)' }}>
              <div className="flex items-center justify-center gap-8 md:gap-16">
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-ink mb-1">
                    <span style={{ filter: 'blur(10px)', opacity: 0 }}>10x</span>
                  </p>
                  <p className="text-[12px] text-ink/30 tracking-wide">Faster execution</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-ink mb-1">
                    <span style={{ filter: 'blur(10px)', opacity: 0 }}>99.9%</span>
                  </p>
                  <p className="text-[12px] text-ink/30 tracking-wide">Uptime</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-ink mb-1">
                    <span style={{ filter: 'blur(10px)', opacity: 0 }}>500+</span>
                  </p>
                  <p className="text-[12px] text-ink/30 tracking-wide">Integrations</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-ink mb-1">
                    <span style={{ filter: 'blur(10px)', opacity: 0 }}>24/7</span>
                  </p>
                  <p className="text-[12px] text-ink/30 tracking-wide">Autonomous</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="py-24 md:py-36 bg-white text-center border-b border-rule relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
              <h2 className="text-display-lg font-bold text-ink mb-6">
                <span className="block">
                  <span className="block overflow-hidden pb-[0.15em]">
                    <span className="block" style={{ transform: 'translateY(120%)' }}>
                      Start building
                    </span>
                  </span>
                  <span className="block overflow-hidden pb-[0.15em]">
                    <span className="block" style={{ transform: 'translateY(120%)' }}>
                      with Keybites
                    </span>
                  </span>
                </span>
              </h2>
            </div>
            <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
              <p className="text-lg md:text-xl text-ink/50 max-w-xl mx-auto mb-10 leading-relaxed">
                Deploy intelligent agents that transform how your team works.
              </p>
            </div>
            <div style={{ opacity: 0, transform: 'translateY(40px)' }}>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-ink hover:bg-ink/90 rounded-full transition-colors">
                  Get started
                </Link>
                <Link to="/platform" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-ink border border-ink/20 hover:border-ink/40 rounded-full transition-colors">
                  Explore platform
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}