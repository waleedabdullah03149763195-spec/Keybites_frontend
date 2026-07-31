import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }, [location.pathname])

  // ESC key listener to close side menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        document.body.style.overflow = ''
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }

  const toggleMenu = (e) => {
    e.stopPropagation()
    if (menuOpen) {
      closeMenu()
    } else {
      setMenuOpen(true)
      document.body.style.overflow = 'hidden'
    }
  }

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/agents' },
    { label: 'Products', path: '/platform' },
    { label: 'About', path: '/workflows' },
    { label: 'Contact', path: '/contact' },
  ]

  const drawerNavItems = [
    { num: '01', label: 'Home', path: '/' },
    { num: '02', label: 'Agents', path: '/agents' },
    { num: '03', label: 'Platform', path: '/platform' },
    { num: '04', label: 'Workflows', path: '/workflows' },
    { num: '05', label: 'Use Cases', path: '/use-cases' },
    { num: '06', label: 'Integrations', path: '/platform#architecture' },
    { num: '07', label: 'Security', path: '/platform' },
    { num: '08', label: 'Pricing', path: '/pricing' },
    { num: '09', label: 'Resources', path: '/use-cases' },
    { num: '10', label: 'Contact', path: '/contact' },
  ]

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path.split('#')[0])
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-white/70 backdrop-blur-lg">
        <div className="flex items-center justify-between h-14 lg:h-16 px-6 md:px-8 lg:px-12">
          {/* Logo */}
          <Link to="/" className="relative z-[60] flex-shrink-0 group">
            <img 
              src="/keybytes-logo.svg" 
              alt="KeyBytes — powered by Avant Labs" 
              className="h-8 w-auto transition-opacity duration-200 group-hover:opacity-80"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(item.path)
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    active ? 'text-ink' : 'text-ink/40 hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="relative z-[60] flex items-center gap-2">
            <button
              onClick={toggleMenu}
              type="button"
              aria-label="Toggle Navigation Menu"
              aria-expanded={menuOpen}
              className="flex items-center gap-3 rounded-full px-4 py-2 border border-ink/10 hover:border-ink/25 transition-colors duration-300 group"
            >
              <span className="text-[13px] font-medium text-ink/60 group-hover:text-ink transition-colors">
                Menu
              </span>
              <div className="flex flex-col items-center justify-center w-4 h-3.5 gap-[4px]">
                <span
                  className="block h-[1.5px] w-4 origin-center bg-ink transition-transform duration-300"
                  style={{
                    transform: menuOpen ? 'rotate(45deg) translateY(2.5px)' : 'none',
                  }}
                ></span>
                <span
                  className="block h-[1.5px] w-4 origin-center bg-ink transition-transform duration-300"
                  style={{
                    transform: menuOpen ? 'rotate(-45deg) translateY(-2.5px)' : 'none',
                  }}
                ></span>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Side Menu Backdrop */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 40,
          background: 'rgba(0,0,0,0.45)',
          transition: 'opacity 0.3s ease',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          display: menuOpen ? 'block' : 'none',
        }}
      />

      {/* Side Menu Drawer */}
      <div
        className="fixed top-0 right-0 bottom-0 w-full sm:w-[480px] lg:w-[520px] bg-white overflow-y-auto"
        style={{
          zIndex: 50,
          transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: menuOpen ? 'auto' : 'none',
          visibility: menuOpen ? 'visible' : 'hidden',
        }}
      >
        <div className="h-20"></div>
        
        <nav className="px-8 md:px-12 py-6">
          <div className="space-y-0">
            {drawerNavItems.map((item) => {
              const active = isActive(item.path)
              return (
                <div key={item.num} className="border-b border-ink/[0.06]">
                  <Link
                    to={item.path}
                    onClick={closeMenu}
                    className="group flex items-center justify-between py-4"
                  >
                    <div className="flex items-center gap-4">
                      <span className={`text-xs font-mono tabular-nums w-7 ${active ? 'text-electric-dark' : 'text-ink/25'}`}>
                        {item.num}
                      </span>
                      <span className={`text-lg md:text-xl font-semibold transition-colors duration-200 ${active ? 'text-electric-dark' : 'text-ink group-hover:text-electric-dark'}`}>
                        {item.label}
                      </span>
                    </div>
                    <span className="text-electric-dark">
                      <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </Link>
                </div>
              )
            })}
          </div>
        </nav>

        <div className="px-8 md:px-12 py-8 mt-4 border-t border-ink/[0.06]">
          <div className="space-y-6">
            <div>
              <p className="text-[10px] font-mono text-ink/30 uppercase tracking-[0.2em] mb-2">Platform</p>
              <p className="text-sm text-ink/60 leading-relaxed">
                The future interface for AI agents. Design, deploy, and orchestrate autonomous systems.
              </p>
            </div>
            <div>
              <p className="text-[10px] font-mono text-ink/30 uppercase tracking-[0.2em] mb-2">Contact</p>
              <a href="mailto:hello@keybites.ai" className="text-sm text-ink hover:text-electric-dark transition-colors">
                hello@keybites.ai
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
