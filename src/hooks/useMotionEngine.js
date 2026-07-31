import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useMotionEngine() {
  const location = useLocation()

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0)

    // Helper function for easing animation
    function ease(t) {
      return 1 - Math.pow(1 - t, 3)
    }

    function countTo(el, end, suf, dur, dec) {
      dec = dec !== undefined ? dec : end % 1 ? 1 : 0
      const t0 = performance.now()
      function tick(now) {
        const p = Math.min((now - t0) / dur, 1)
        el.textContent = (ease(p) * end).toFixed(dec) + suf
        if (p < 1) requestAnimationFrame(tick)
        else el.textContent = end.toFixed(dec) + suf
      }
      requestAnimationFrame(tick)
    }

    function revealElement(el) {
      if (!el) return
      // Skip form elements and their containers to prevent layout issues
      if (el.matches('input, textarea, select, label, button, form')) return
      if (el.closest('form')) return
      
      el.style.transition = 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0) translateX(0) scale(1)'
      el.style.filter = 'none'

      const children = el.querySelectorAll('[style]')
      children.forEach((child) => {
        if (child.style.filter && child.style.filter.includes('blur(10px)')) return
        // Skip form elements and their containers in children as well
        if (child.matches('input, textarea, select, label, button, form')) return
        if (child.closest('form')) return
        
        child.style.transition = 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)'
        child.style.opacity = '1'
        child.style.transform = 'translateY(0) translateX(0) scale(1)'
      })
    }

    function revealParents(el) {
      let n = el.parentElement
      while (n && n !== document.body) {
        if (n.style.opacity === '0' || (n.style.transform && n.style.transform !== 'none' && n.style.transform !== '')) {
          revealElement(n)
        }
        n = n.parentElement
      }
    }

    function nearText(el) {
      const c =
        el.closest('.text-center') ||
        el.closest('.flex-shrink-0') ||
        el.closest('[class*="col-span"]') ||
        (el.parentElement && el.parentElement.parentElement) ||
        el.parentElement
      return c ? c.textContent.toLowerCase() : ''
    }

    const TARGETS = [
      ['faster execution', 10],
      ['uptime', 99.9],
      ['core services', 5],
      ['tool integrations', 500],
      ['avg accuracy', 94],
      ['faster than manual', 10],
      ['context utilization', 67],
      ['confidence', 94],
      ['audited', 100],
      ['integrations', 500],
      ['autonomous', 24],
      ['agents', 4],
      ['pipeline stages', 7],
      ['development stages', 7],
      ['projects delivered', 100],
      ['client satisfaction', 99.9],
      ['tasks executed', 100],
      ['latency', 50],
    ]

    const BAR_MAP = {
      Research: 72,
      Design: 38,
      Support: 100,
      Sales: 56,
      'Long-term': 80,
      Working: 50,
      Shared: 30,
      '$42': 31,
      '$28': 21,
      '$65': 48,
      '$2.4': 100,
      '$1.8': 75,
      '$1.2': 50,
    }

    const activeCounters = new Set()
    const activeBars = new Set()
    const activeWipes = new Set()

    function isHiddenTransform(t) {
      if (!t) return false
      return (
        t.includes('translateY(120%)') ||
        t.includes('translateY(110%)') ||
        t.includes('translateY(100%)') ||
        t.includes('translateY(40px)') ||
        t.includes('translateY(60px)') ||
        t.includes('translateY(30px)') ||
        t.includes('translateY(24px)') ||
        t.includes('translateY(20px)') ||
        t.includes('translateY(15px)') ||
        t.includes('translateY(-10px)') ||
        t.includes('translateY(10px)') ||
        t.includes('translateY(8px)') ||
        t.includes('translateY(12px)') ||
        t.includes('translateX(-12px)') ||
        t.includes('translateX(12px)') ||
        t.includes('translateX(-8px)') ||
        t.includes('scale(0.8)') ||
        t.includes('scale(0.85)') ||
        t.includes('scale(0.9)')
      )
    }

    function scanAll() {
      const vh = window.innerHeight

      // Query all elements with inline styles once
      const allStyled = Array.from(document.querySelectorAll('[style]'))

      // 1. Reveal hidden opacity / translateY elements using JS style property access
      allStyled.forEach((el) => {
        if (el.closest('header')) return
        if (el.style.filter && el.style.filter.includes('blur')) return
        if (el.matches('h1 .inline-block')) return
        // Skip form elements to prevent layout breakage
        if (el.matches('input, textarea, select, label, button, form')) return
        if (el.closest('form')) return

        const isHidden = el.style.opacity === '0' || isHiddenTransform(el.style.transform)
        if (!isHidden) return

        const rect = el.getBoundingClientRect()
        if (rect.top < vh + 120 && rect.bottom > -120) {
          revealParents(el)
          revealElement(el)
        }
      })

      // 2. Headline clip Y animations
      allStyled.forEach((el) => {
        const t = el.style.transform
        if (!t) return
        if (
          t.includes('translateY(120%)') ||
          t.includes('translateY(110%)') ||
          t.includes('translateY(100%)')
        ) {
          const rect = el.getBoundingClientRect()
          if (rect.top < vh + 120 && rect.bottom > -120) {
            el.style.transition = 'transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.7s ease'
            el.style.transform = 'translateY(0)'
            el.style.opacity = '1'
          }
        }
      })

      // 3. Image clip path wipes — use JS clipPath property
      allStyled.forEach((el) => {
        if (activeWipes.has(el)) return
        const cp = el.style.clipPath
        if (!cp) return
        // Matches both "inset(0 100% 0 0)" and "inset(0px 100% 0px 0px)" React variants
        if (cp.includes('inset(0') && cp.includes('100%')) {
          const rect = el.getBoundingClientRect()
          if (rect.top < vh + 120 && rect.bottom > -120) {
            activeWipes.add(el)
            el.style.transition = 'clip-path 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
            el.style.clipPath = 'inset(0 0% 0 0)'
            const inner = el.querySelector('[style]')
            if (inner && inner.style.transform && inner.style.transform.includes('scale(1.15)')) {
              setTimeout(() => {
                inner.style.transition = 'transform 1.5s cubic-bezier(0.16, 1, 0.3, 1)'
                inner.style.transform = 'scale(1)'
              }, 100)
            }
          }
        }
      })

      // 4. Hero video clip path reveal — matches "inset(50% 50% 50% 50% ...)"
      allStyled.forEach((el) => {
        if (activeWipes.has(el)) return
        const cp = el.style.clipPath
        if (!cp) return
        if (cp.includes('50%') && cp.includes('inset')) {
          const rect = el.getBoundingClientRect()
          if (rect.top < vh + 200) {
            activeWipes.add(el)
            el.style.transition = 'clip-path 1.4s cubic-bezier(0.16, 1, 0.3, 1)'
            el.style.clipPath = 'inset(0% 0% 0% 0% round 24px)'
            const vi = el.querySelector('[style]')
            if (vi && vi.style.transform && vi.style.transform.includes('scale(1.3)')) {
              vi.style.transition = 'transform 1.4s cubic-bezier(0.16, 1, 0.3, 1)'
              vi.style.transform = 'scale(1)'
            }
          }
        }
      })

      // Hero scale lines
      allStyled.forEach((el) => {
        if (el.style.transform === 'scaleY(0)') {
          el.style.transition = 'transform 1s ease'
          el.style.transform = 'scaleY(1)'
        }
        if (el.style.transform === 'scaleX(0)') {
          el.style.transition = 'transform 1s ease'
          el.style.transform = 'scaleX(1)'
        }
      })

      // 5. Letter-by-letter reveal for Agents page headers
      const letters = document.querySelectorAll('h1 .inline-block[style]')
      if (letters.length > 0) {
        letters.forEach((l, i) => {
          if (l.style.transform && l.style.transform.includes('translateY(100%)')) {
            setTimeout(() => {
              l.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              l.style.opacity = '1'
              l.style.transform = 'none'
            }, 280 + i * 22)
          }
        })
      }

      // 6. Metric counters with blur(10px) — use el.style.filter JS property
      allStyled.forEach((span) => {
        if (activeCounters.has(span)) return
        if (!(span.style.filter && span.style.filter.includes('blur'))) return

        const rect = span.getBoundingClientRect()
        if (rect.top < vh + 120 && rect.bottom > -120) {
          const rawText = span.textContent.trim()
          
          // Extract number and suffix separately
          let numPart = rawText.replace(/[^\d.]/g, '') // Extract just the number
          let suffix = rawText.replace(/[\d.]/g, '') // Extract just non-numeric characters
          
          const nearby = nearText(span)
          let target = 0

          for (let j = 0; j < TARGETS.length; j++) {
            if (nearby.indexOf(TARGETS[j][0]) !== -1) {
              target = TARGETS[j][1]
              break
            }
          }
          
          if (target === 0 && numPart) {
            target = parseFloat(numPart)
          }

          if (target !== 0) {
            activeCounters.add(span)
            revealParents(span)

            const cell = span.closest('.text-center') || span.closest('.flex-shrink-0') || span.closest('[class*="col-span"]')
            if (cell) {
              cell.querySelectorAll('[style]').forEach((lbl) => {
                if (lbl.style.opacity === '0') revealElement(lbl)
              })
            }

            span.style.transition = 'filter 0.7s ease, opacity 0.7s ease'
            span.style.filter = 'none'
            span.style.opacity = '1'
            countTo(span, target, suffix, 1400, target % 1 ? 1 : 0)
          }
        }
      })

      // 7. Progress bars — use el.style.width JS property
      allStyled.forEach((bar) => {
        if (activeBars.has(bar)) return
        if (!(bar.style.width === '0px' || bar.style.width === '0%')) return

        const rect = bar.getBoundingClientRect()
        if (rect.top < vh + 120 && rect.bottom > -120) {
          const ctx = (bar.closest('div')?.parentElement || bar.closest('div'))?.textContent || ''
          let pct = 0
          for (let k in BAR_MAP) {
            if (ctx.indexOf(k) !== -1) {
              pct = BAR_MAP[k]
              break
            }
          }
          if (!pct) {
            const m = ctx.match(/(\d+)%/)
            if (m) pct = parseInt(m[1])
          }

          if (pct > 0) {
            activeBars.add(bar)
            revealParents(bar)
            bar.style.transition = 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
            bar.style.width = pct + '%'
          }
        }
      })
    }

    // Run scans immediately with multiple delays to catch all elements
    scanAll()
    const t1 = setTimeout(scanAll, 50)
    const t2 = setTimeout(scanAll, 150)
    const t3 = setTimeout(scanAll, 400)
    const t4 = setTimeout(scanAll, 800)

    let isScanning = false
    function handleScrollOrResize() {
      if (!isScanning) {
        isScanning = true
        requestAnimationFrame(() => {
          scanAll()
          isScanning = false
        })
      }
    }

    window.addEventListener('scroll', handleScrollOrResize, { passive: true })
    window.addEventListener('resize', handleScrollOrResize, { passive: true })

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
      window.removeEventListener('scroll', handleScrollOrResize)
      window.removeEventListener('resize', handleScrollOrResize)
    }
  }, [location.pathname])
}
