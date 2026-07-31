import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useMotionEngine } from '../hooks/useMotionEngine'

export default function Contact() {
  useMotionEngine()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    teamSize: '',
    useCase: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1000)
  }

  return (
    <div className="bg-white text-ink min-h-screen font-sans overflow-x-hidden">
      <Header />

      <main className="min-h-screen">
        {/* HERO SECTION */}
        <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 text-center">
          <div className="section-padding max-container">
            <div className="max-w-4xl mx-auto">
              <div className="mb-8" style={{ opacity: 0, transform: 'scale(0.8)' }}>
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-emerald-600 border border-emerald-200 rounded-full px-5 py-2 bg-emerald-50">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Available now
                </span>
              </div>

              <h1 className="text-display-lg md:text-display-xl font-bold text-ink mb-8" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                Let's Build Your <span className="text-blue-600">Digital Solution</span>
              </h1>

              <p className="text-xl md:text-2xl text-ink/50 leading-relaxed max-w-2xl mx-auto" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                Tell us about your project and we'll show you how KeyBytes can bring your vision to life.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT INFO CARDS */}
        <section className="pb-16">
          <div className="section-padding max-container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <div className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-ink/[0.06]" style={{ opacity: 0, transform: 'translateY(30px)' }}>
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink/40 mb-1">Email</div>
                  <a href="mailto:hello@keybytes.com" className="text-base font-semibold text-ink hover:text-blue-600 transition-colors">
                    hello@keybytes.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-ink/[0.06]" style={{ opacity: 0, transform: 'translateY(30px)' }}>
                <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink/40 mb-1">Response time</div>
                  <div className="text-base font-semibold text-ink">Within 24 hours</div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-ink/[0.06]" style={{ opacity: 0, transform: 'translateY(30px)' }}>
                <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink/40 mb-1">Enterprise</div>
                  <div className="text-base font-semibold text-ink">Custom onboarding</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FORM SECTION WITH WHAT HAPPENS NEXT */}
        <section className="pb-24 md:pb-32">
          <div className="section-padding max-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-7xl mx-auto items-start">
              
              {/* LEFT SIDE - FORM */}
              <div>
                <div className="bg-white rounded-3xl border border-ink/[0.06] p-8 md:p-12 shadow-sm sticky top-8" style={{ opacity: 0, transform: 'translateY(30px)' }}>
                  {submitted ? (
                    <div className="text-center py-16">
                      <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold text-ink mb-4">Thank you for reaching out!</h3>
                      <p className="text-lg text-ink/60 mb-8">Our team will get back to you shortly.</p>
                      <button
                        onClick={() => {
                          setSubmitted(false)
                          setFormData({ name: '', email: '', company: '', teamSize: '', useCase: '', message: '' })
                        }}
                        className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-ink text-white font-semibold hover:bg-ink/90 transition-colors"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <>
                      <h2 className="text-3xl font-bold text-ink mb-2">Book a demo</h2>
                      <p className="text-ink/50 mb-10">Fill out the form and our team will get back to you shortly.</p>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-semibold text-ink/60 mb-2">Name</label>
                            <input
                              type="text"
                              required
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#f8f8f8] border border-ink/[0.08] text-ink placeholder:text-ink/30 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                              placeholder="Your full name"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-ink/60 mb-2">Work Email</label>
                            <input
                              type="email"
                              required
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#f8f8f8] border border-ink/[0.08] text-ink placeholder:text-ink/30 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                              placeholder="you@company.com"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-semibold text-ink/60 mb-2">Company</label>
                            <input
                              type="text"
                              required
                              value={formData.company}
                              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#f8f8f8] border border-ink/[0.08] text-ink placeholder:text-ink/30 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                              placeholder="Company name"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-ink/60 mb-2">Team Size</label>
                            <select
                              required
                              value={formData.teamSize}
                              onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#f8f8f8] border border-ink/[0.08] text-ink focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                            >
                              <option value="">Select team size</option>
                              <option value="1-10">1-10</option>
                              <option value="11-50">11-50</option>
                              <option value="51-200">51-200</option>
                              <option value="201+">201+</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-ink/60 mb-2">Primary Use Case</label>
                          <select
                            required
                            value={formData.useCase}
                            onChange={(e) => setFormData({ ...formData, useCase: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#f8f8f8] border border-ink/[0.08] text-ink focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                          >
                            <option value="">Select use case</option>
                            <option value="web">Web Development</option>
                            <option value="mobile">Mobile App Development</option>
                            <option value="desktop">Desktop Applications</option>
                            <option value="embedded">Embedded Systems</option>
                            <option value="cloud">Cloud Hosting</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-ink/60 mb-2">Message</label>
                          <textarea
                            rows={4}
                            required
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#f8f8f8] border border-ink/[0.08] text-ink placeholder:text-ink/30 focus:outline-none focus:border-blue-500 focus:bg-white transition-all resize-none"
                            placeholder="Tell us about your project..."
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full py-4 px-8 rounded-full bg-ink text-white font-bold hover:bg-ink/90 transition-all disabled:opacity-50"
                        >
                          {loading ? 'Sending...' : 'Book a Demo'}
                        </button>
                      </form>
                    </>
                  )}
                </div>
              </div>

              {/* RIGHT SIDE - WHAT HAPPENS NEXT */}
              <div>
                <div className="mb-12" style={{ opacity: 0, transform: 'translateY(40px)' }}>
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink/40 mb-8">What happens next</div>
                </div>

                <div className="relative">
                  {[
                    { num: '01', title: 'Review your workflow', desc: 'Our team analyzes your current processes and identifies automation opportunities.' },
                    { num: '02', title: 'Map agent opportunities', desc: 'We design a custom agent configuration tailored to your team\'s needs.' },
                    { num: '03', title: 'Demo the right system', desc: 'See Agent OS in action with a personalized walkthrough of your use case.' },
                    { num: '04', title: 'Get an automation plan', desc: 'Receive a detailed plan for deploying agents across your workflows.' },
                  ].map((step, index) => (
                    <div key={step.num} className={`relative flex gap-6 ${index !== 3 ? 'mb-12' : ''}`} style={{ opacity: 0, transform: 'translateY(30px)' }}>
                      {/* Timeline Circle and Line */}
                      <div className="flex flex-col items-center flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center">
                          <span className="text-sm font-semibold text-blue-600">{step.num}</span>
                        </div>
                        {/* Connecting Line - only show if not last item */}
                        {index !== 3 && (
                          <div className="w-px h-12 bg-gray-200 mt-2"></div>
                        )}
                      </div>
                      
                      {/* Content */}
                      <div className="pt-2">
                        <h3 className="text-lg font-bold text-ink mb-2">{step.title}</h3>
                        <p className="text-sm text-ink/60 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* PREFER EMAIL - ENHANCED */}
        <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-violet-50 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(139,92,246,0.1),transparent_50%)]"></div>
          <div className="section-padding max-container relative">
            <div className="max-w-3xl mx-auto text-center">
              <div className="mb-8" style={{ opacity: 0, transform: 'translateY(20px)' }}>
                <div className="inline-flex items-center gap-3 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-violet-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold text-ink mb-4">Prefer email?</h3>
                <p className="text-lg text-ink/60 mb-8">Skip the form and reach out directly. We'd love to hear from you!</p>
                
                <div className="inline-flex items-center gap-4 bg-white rounded-2xl px-8 py-6 shadow-lg border border-ink/[0.06] hover:shadow-xl transition-all duration-300 group">
                  <div className="flex items-center gap-3">
                    <span className="text-lg text-ink/60">Reach us at</span>
                    <a 
                      href="mailto:hello@keybytes.com" 
                      className="text-xl font-bold text-blue-600 hover:text-blue-700 transition-colors group-hover:scale-105 transform duration-200"
                    >
                      hello@keybytes.com
                    </a>
                  </div>
                  <svg className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>

                <div className="mt-8 flex items-center justify-center gap-6 text-sm text-ink/40">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    <span>Quick response</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span>Direct communication</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-violet-500"></div>
                    <span>No spam</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
