import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useMotionEngine } from '../hooks/useMotionEngine'

export default function Platform() {
  useMotionEngine()

  return (
    <div className="bg-white text-ink min-h-screen font-sans overflow-x-hidden">
      <Header />

      <main className="min-h-screen">
        {/* HERO SECTION */}
        <section className="relative pt-28 pb-12 md:pt-36 md:pb-16 flex items-center justify-center overflow-hidden section-padding">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full opacity-20 blur-[120px]"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(59,130,246,0.15) 0%, rgba(139,92,246,0.08) 40%, transparent 70%)',
              zIndex: 0,
            }}
          />

          <div className="relative z-10 max-container w-full flex flex-col items-center text-center">
            <div className="mb-8" style={{ opacity: 0, transform: 'translateY(20px) scale(0.95)' }}>
              <span className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-ink/60 glass">
                <span className="h-1.5 w-1.5 rounded-full bg-electric animate-glow-pulse" />
                Cloud Hosting
              </span>
            </div>

            <div className="max-w-5xl mx-auto mb-8">
              <h1 className="text-display-lg font-bold text-ink">
                Powering Businesses
              </h1>
              <h1 className="text-display-lg font-bold gradient-text">
                with Cloud Hosting
              </h1>
            </div>

            <p className="max-w-4xl mx-auto text-lg md:text-xl text-ink/50 leading-relaxed mb-10" style={{ opacity: 0, transform: 'translateY(40px)' }}>
              KeyBytes delivers secure cloud hosting services that ensure maximum uptime, fast performance, and seamless scalability for businesses of every size.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4" style={{ opacity: 0, transform: 'translateY(30px)' }}>
              <a href="#architecture" className="relative inline-flex items-center justify-center rounded-full font-medium cursor-pointer px-8 py-4 text-lg bg-ink text-white hover:bg-ink/90 transition-colors">
                Explore Cloud Hosting
              </a>
              <Link to="/pricing" className="relative inline-flex items-center justify-center rounded-full font-medium cursor-pointer px-8 py-4 text-lg bg-white text-ink border border-ink/20 hover:border-ink/40 transition-colors">
                View Hosting Plans
              </Link>
            </div>
          </div>
        </section>

        {/* CLOUD SOLUTIONS */}
        <div id="architecture">
          <section className="py-20 md:py-32 relative">
            <div className="section-padding max-container">
              <div className="text-center mb-20">
                <p className="text-electric text-sm font-medium tracking-wider uppercase mb-4" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  Cloud Solutions
                </p>
                <h2 className="text-display-md font-bold text-ink mb-4" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  One Platform. Complete Cloud Solutions.
                </h2>
                <p className="text-lg text-ink/50 max-w-2xl mx-auto" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  Our cloud hosting platform combines performance, security, scalability, and reliability to keep your applications running smoothly and your business growing.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black/[0.04] rounded-3xl overflow-hidden border border-ink/[0.06]">
                {[
                  { icon: '☁️', title: 'Optimized Cloud Hosting', desc: 'Deploy your applications on secure, high-performance cloud infrastructure designed for maximum uptime, fast loading speeds, and seamless scalability.', color: '#3b82f6' },
                  { icon: '🔒', title: 'Advanced Security', desc: 'Protect your applications and data with enterprise-grade security, SSL encryption, firewalls, automated backups, and continuous monitoring.', color: '#ef4444' },
                  { icon: '📈', title: 'Scalable Resources', desc: 'Scale your hosting resources as your business grows without downtime, ensuring consistent performance during peak traffic.', color: '#10b981' },
                  { icon: '📊', title: 'Performance Monitoring', desc: 'Monitor server health, application performance, and resource usage with real-time insights and detailed reporting.', color: '#f59e0b' },
                  { icon: '🌐', title: 'Reliable Connectivity', desc: 'Deliver fast experiences worldwide with reliable cloud infrastructure designed for high availability and minimal latency.', color: '#22d3ee' },
                  { icon: '🛠️', title: '24/7 Expert Support', desc: 'Our experienced support team is available to assist with deployment, troubleshooting, maintenance, and technical guidance whenever you need it.', color: '#8b5cf6' },
                ].map((item) => (
                  <div key={item.title} className="group relative bg-white p-8 md:p-10 transition-colors duration-500 hover:bg-surface" style={{ opacity: 0, transform: 'translateY(30px)' }}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110" style={{ backgroundColor: `${item.color}15`, border: `1px solid ${item.color}25` }}>
                      <span className="text-2xl">{item.icon}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-ink mb-3">{item.title}</h3>
                    <p className="text-[14px] text-ink/40 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* CTA SECTION */}
        <section className="py-24 md:py-36 bg-surface text-center border-b border-rule">
          <div className="section-padding max-container">
            <h2 className="text-display-md font-bold text-ink mb-6" style={{ opacity: 0, transform: 'translateY(40px)' }}>
              Ready to Scale Your Business?
            </h2>
            <p className="text-xl text-ink/50 max-w-xl mx-auto mb-10" style={{ opacity: 0, transform: 'translateY(40px)' }}>
              Get started with KeyBytes cloud hosting today and experience the difference.
            </p>
            <div className="flex justify-center gap-4" style={{ opacity: 0, transform: 'translateY(40px)' }}>
              <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-ink hover:bg-ink/90 rounded-full transition-colors">
                Get Started
              </Link>
              <Link to="/pricing" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-ink border border-ink/20 hover:border-ink/40 rounded-full transition-colors">
                View Pricing
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
