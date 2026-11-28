import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function LoadingScreen({ isReady, onExited }) {
  const overlayRef = useRef(null)

  useGSAP(
    () => {
      gsap.to('.loader-cat', {
        y: -8,
        rotation: 3,
        duration: 0.55,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.loader-dot', {
        y: -5,
        opacity: 1,
        duration: 0.4,
        stagger: 0.14,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    },
    { scope: overlayRef }
  )

  useGSAP(
    () => {
      if (!isReady) return

      gsap.to(overlayRef.current, {
        yPercent: -100,
        duration: 0.75,
        ease: 'power3.inOut',
        onComplete: onExited,
      })
    },
    { scope: overlayRef, dependencies: [isReady] }
  )

  return (
    <div
      ref={overlayRef}
      aria-live="polite"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cream text-charcoal select-none"
    >
      <svg
        viewBox="0 0 84 64"
        fill="none"
        aria-hidden="true"
        className="loader-cat w-24 sm:w-28 h-auto overflow-visible"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g className="stroke-charcoal" strokeWidth="3.5">
          <path d="M22 26 L26 10 L37 22" />
          <path d="M47 22 L58 10 L62 26" />
          <path d="M37 22 Q42 20 47 22" />
          <circle cx="33" cy="34" r="2.4" className="fill-charcoal stroke-none" />
          <circle cx="51" cy="34" r="2.4" className="fill-charcoal stroke-none" />
          <path d="M40 39 L44 39 L42 42 Z" className="fill-oak stroke-oak" />
          <path d="M38 45 Q42 48 46 45" strokeWidth="2.8" />
          <path d="M10 34 L22 36" strokeWidth="2.6" />
          <path d="M12 42 L23 41" strokeWidth="2.6" />
          <path d="M62 36 L74 34" strokeWidth="2.6" />
          <path d="M61 41 L72 42" strokeWidth="2.6" />
        </g>
      </svg>

      <div className="mt-3 flex items-baseline gap-1 font-batolah text-2xl sm:text-3xl tracking-wide text-charcoal">
        <span>waking up the cats</span>
        <span className="loader-dot opacity-30 text-oak">.</span>
        <span className="loader-dot opacity-30 text-oak">.</span>
        <span className="loader-dot opacity-30 text-oak">.</span>
      </div>
    </div>
  )
}