import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <footer className="relative overflow-hidden bg-[#0a0a0a] text-white">
      <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr_1fr] border-b border-white/10">
        {/* Brand Column */}
        <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-white/10">
          <Link to="/" className="text-lg font-bold text-white tracking-tight inline-block mb-6">
            Keybites<span className="text-white/60">.</span>
          </Link>
          <p className="text-xs text-white/50 leading-relaxed mb-6 max-w-sm">
            The future interface for AI agents. Design, deploy, and orchestrate autonomous systems.
          </p>

          <form onSubmit={handleSubmit} className="flex">
            <input
              type="email"
              placeholder="you@email.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 min-w-0 px-4 py-2.5 rounded-l-2xl text-sm text-white placeholder:text-white/30 bg-white/[0.08] border border-white/[0.12] focus:outline-none focus:border-white/30 transition-colors duration-300"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-r-2xl bg-white text-ink text-sm font-medium hover:bg-white/90 transition-colors flex-shrink-0 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </form>
          {subscribed && <p className="text-xs text-emerald-400 mt-2">Thank you for subscribing!</p>}
        </div>

        {/* Platform Column */}
        <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-white/10">
          <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em] block mb-1">KYBT.01</span>
          <h3 className="text-xs font-mono text-white/60 uppercase tracking-[0.2em] mb-6">Platform</h3>
          <ul className="space-y-3">
            <li>
              <Link to="/agents" className="text-sm text-white/60 hover:text-white transition-colors duration-300">
                Agents
              </Link>
            </li>
            <li>
              <Link to="/platform" className="text-sm text-white/60 hover:text-white transition-colors duration-300">
                Platform
              </Link>
            </li>
            <li>
              <Link to="/workflows" className="text-sm text-white/60 hover:text-white transition-colors duration-300">
                Workflows
              </Link>
            </li>
            <li>
              <Link to="/platform#architecture" className="text-sm text-white/60 hover:text-white transition-colors duration-300">
                Integrations
              </Link>
            </li>
          </ul>
        </div>

        {/* Solutions Column */}
        <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-white/10">
          <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em] block mb-1">KYBT.02</span>
          <h3 className="text-xs font-mono text-white/60 uppercase tracking-[0.2em] mb-6">Solutions</h3>
          <ul className="space-y-3">
            <li>
              <Link to="/use-cases" className="text-sm text-white/60 hover:text-white transition-colors duration-300">
                Use Cases
              </Link>
            </li>
            <li>
              <Link to="/platform" className="text-sm text-white/60 hover:text-white transition-colors duration-300">
                Security
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="text-sm text-white/60 hover:text-white transition-colors duration-300">
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/use-cases" className="text-sm text-white/60 hover:text-white transition-colors duration-300">
                Customers
              </Link>
            </li>
          </ul>
        </div>

        {/* Company Column */}
        <div className="p-8 md:p-10">
          <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em] block mb-1">KYBT.03</span>
          <h3 className="text-xs font-mono text-white/60 uppercase tracking-[0.2em] mb-6">Company</h3>
          <ul className="space-y-3">
            <li>
              <Link to="/use-cases" className="text-sm text-white/60 hover:text-white transition-colors duration-300">
                Resources
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-sm text-white/60 hover:text-white transition-colors duration-300">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-sm text-white/60 hover:text-white transition-colors duration-300">
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-sm text-white/60 hover:text-white transition-colors duration-300">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Watermark Section */}
      <div className="relative px-6 md:px-10 pt-12 pb-6 overflow-hidden select-none">
        <div>
          <h2
            className="text-white/[0.08] font-bold leading-[0.85] tracking-tighter select-none whitespace-nowrap"
            style={{ fontSize: 'clamp(4rem, 16vw, 20rem)' }}
          >
            Keybites
          </h2>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-8 md:px-10 py-6 border-t border-white/10">
        <p className="text-xs text-white/30">© 2025 Keybites. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-xs text-white/30 hover:text-white transition-colors duration-300">
            Twitter
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-xs text-white/30 hover:text-white transition-colors duration-300">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-xs text-white/30 hover:text-white transition-colors duration-300">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}