import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function BrandHeader() {
  const headerRef = useRef(null)

  useGSAP(
    () => {
      gsap.from('.brand-piece', {
        y: 18,
        opacity: 0,
        rotation: -5,
        duration: 0.7,
        stagger: 0.12,
        ease: 'back.out(1.7)',
      })
    },
    { scope: headerRef }
  )

  const handleCatBoop = (e) => {
    gsap.fromTo(
      e.currentTarget,
      { rotation: -14, scale: 1.18 },
      { rotation: 0, scale: 1, duration: 0.55, ease: 'elastic.out(1, 0.4)' }
    )
  }

  return (
    <header
      ref={headerRef}
      className="flex flex-col items-center justify-center pt-10 pb-6 select-none"
    >
      <div className="relative inline-flex flex-col items-center font-batolah text-charcoal leading-none">
        {/* Baris atas: cat ' o + doodle muka kucing */}
        <div className="flex items-center gap-3 sm:gap-5 text-7xl sm:text-9xl md:text-[10.5rem] lg:text-[12rem]">
          <span className="brand-piece inline-block -rotate-3">cat</span>
          <span className="brand-piece inline-block text-oak -translate-y-3 sm:-translate-y-5">&rsquo;</span>
          <span className="brand-piece inline-block rotate-2">o</span>

          <button
            type="button"
            onClick={handleCatBoop}
            aria-label="Cat O Cafe mascot"
            className="brand-piece ml-1 sm:ml-3 inline-flex cursor-pointer items-center justify-center focus:outline-none"
          >
            <svg
              viewBox="0 0 84 64"
              fill="none"
              className="w-24 sm:w-32 md:w-40 lg:w-48 h-auto stroke-charcoal"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Telinga */}
              <path d="M22 26 L26 10 L37 22" />
              <path d="M47 22 L58 10 L62 26" />
              <path d="M37 22 Q42 20 47 22" />
              {/* Mata */}
              <circle cx="33" cy="34" r="2.2" className="fill-charcoal stroke-none" />
              <circle cx="51" cy="34" r="2.2" className="fill-charcoal stroke-none" />
              {/* Hidung & mulut */}
              <path d="M40 39 L44 39 L42 42 Z" className="fill-oak stroke-oak" />
              <path d="M38 45 Q42 48 46 45" strokeWidth="2.6" />
              {/* Kumis kiri & kanan */}
              <path d="M10 34 L22 36" strokeWidth="2.5" />
              <path d="M12 42 L23 41" strokeWidth="2.5" />
              <path d="M62 36 L74 34" strokeWidth="2.5" />
              <path d="M61 41 L72 42" strokeWidth="2.5" />
            </svg>
          </button>
        </div>

        {/* Baris bawah: cafe geser ke kanan bawah */}
        <div className="brand-piece self-end pr-2 sm:pr-6 -mt-3 sm:-mt-5 md:-mt-6 text-7xl sm:text-9xl md:text-[10.5rem] lg:text-[12rem] rotate-2">
          cafe
        </div>
      </div>
    </header>
  )
}