import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const CAFE_INFO = {
  address: 'Jl. MT Haryono, Balikpapan, Kalimantan Timur',
  mapsUrl: 'https://maps.google.com/?q=Cat+O+Cafe+Balikpapan',
  instagramHandle: '@catocafebpn',
  instagramUrl: 'https://instagram.com/catocafebpn',
}

function PawPrint({ x, y, scale = 1, rotate = 0, className = 'fill-cream/[0.08]' }) {
  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}
      className={className}
    >
      <path d="M -11 6 C -13 -2, -5 -8, 0 -8 C 5 -8, 13 -2, 11 6 C 12 12, 6 15, 0 13 C -6 15, -12 12, -11 6 Z" />
      <ellipse cx="-12" cy="-9" rx="3.4" ry="4.6" transform="rotate(-22 -12 -9)" />
      <ellipse cx="-4.5" cy="-15" rx="3.4" ry="4.8" transform="rotate(-8 -4.5 -15)" />
      <ellipse cx="4.5" cy="-15" rx="3.4" ry="4.8" transform="rotate(8 4.5 -15)" />
      <ellipse cx="12" cy="-9" rx="3.4" ry="4.6" transform="rotate(22 12 -9)" />
    </g>
  )
}

export default function Footer() {
  const footerRef = useRef(null)

  useGSAP(
    () => {
      gsap.to('.cat-tail', {
        rotation: 4,
        svgOrigin: '811 124',
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    },
    { scope: footerRef }
  )

  const handleEarWiggle = () => {
    gsap.fromTo(
      '.cat-ears-group',
      { rotation: -2, svgOrigin: '233 122' },
      {
        rotation: 2,
        svgOrigin: '233 122',
        duration: 0.14,
        yoyo: true,
        repeat: 3,
        ease: 'sine.inOut',
        onComplete: () => {
          gsap.to('.cat-ears-group', { rotation: 0, svgOrigin: '233 122', duration: 0.2 })
        },
      }
    )
  }

  return (
    <div
      ref={footerRef}
      className="w-full px-4 sm:px-8 pt-28 sm:pt-36 pb-6 sm:pb-10 select-none"
    >
      <footer
        aria-label="Cat O Cafe Footer"
        className="relative mx-auto w-full max-w-6xl rounded-[2.25rem] sm:rounded-[3rem] border-[4px] border-charcoal bg-mahogany text-cream shadow-[6px_6px_0px_#231F1E]"
      >
        {/* Full Paw-Print Pattern Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[calc(2.25rem-4px)] sm:rounded-[calc(3rem-4px)]"
        >
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="footer-paws-pattern"
                width="180"
                height="180"
                patternUnits="userSpaceOnUse"
              >
                <PawPrint x={36} y={40} scale={0.95} rotate={-22} className="fill-cream/[0.08]" />
                <PawPrint x={132} y={32} scale={0.78} rotate={26} className="fill-oak/[0.12]" />
                <PawPrint x={88} y={96} scale={1.05} rotate={14} className="fill-cream/[0.06]" />
                <PawPrint x={30} y={142} scale={0.82} rotate={32} className="fill-oak/[0.11]" />
                <PawPrint x={144} y={146} scale={0.92} rotate={-28} className="fill-cream/[0.08]" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#footer-paws-pattern)" />
          </svg>
        </div>

        {/* Organic Cat Ears & Tail Attached Flush to Top Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-full z-10 mx-auto max-w-4xl px-8 sm:px-16 translate-y-[4px]"
        >
          <svg
            viewBox="0 0 1000 124"
            fill="none"
            className="block h-auto w-full overflow-visible"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Cat Ears */}
            <g
              onClick={handleEarWiggle}
              className="cat-ears-group pointer-events-auto cursor-pointer"
            >
              <path
                d="M 108 125 C 114 76, 128 34, 150 28 C 172 22, 200 58, 212 96 C 224 93, 242 93, 254 96 C 266 58, 294 22, 316 28 C 338 34, 352 76, 358 125 Z"
                className="fill-mahogany"
              />
              <path
                d="M 132 102 C 136 74, 144 50, 156 47 C 168 44, 184 66, 192 94 C 172 92, 150 96, 132 102 Z"
                className="fill-oak/75"
              />
              <path
                d="M 334 102 C 330 74, 322 50, 310 47 C 298 44, 282 66, 274 94 C 294 92, 316 96, 334 102 Z"
                className="fill-oak/75"
              />
              <path
                d="M 108 121 C 114 76, 128 34, 150 28 C 172 22, 200 58, 212 96 C 224 93, 242 93, 254 96 C 266 58, 294 22, 316 28 C 338 34, 352 76, 358 121"
                className="stroke-charcoal"
                strokeWidth="4"
              />
            </g>

            {/* Cat Tail */}
            <g className="cat-tail">
              <path
                d="M 795 126 C 791 88, 773 62, 781 34 C 787 12, 813 6, 823 20 C 832 33, 815 54, 817 76 C 819 94, 827 108, 827 126 Z"
                className="fill-mahogany"
              />
              <path
                d="M 781 34 C 787 12, 813 6, 823 20 C 827 26, 824 34, 820 42 C 807 36, 792 38, 781 46 C 779 42, 780 38, 781 34 Z"
                className="fill-cream"
              />
              <path
                d="M 795 121 C 791 88, 773 62, 781 34 C 787 12, 813 6, 823 20 C 832 33, 815 54, 817 76 C 819 94, 827 108, 827 121"
                className="stroke-charcoal"
                strokeWidth="4"
              />
            </g>
          </svg>
        </div>

        {/* Clean Footer Content */}
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 pt-10 pb-8 sm:px-10 sm:pt-12 sm:pb-10 text-center">
          <div className="inline-flex flex-col items-center">
            <span className="font-batolah text-4xl sm:text-5xl md:text-6xl tracking-wide text-cream -rotate-1">
              cat<span className="text-oak">&rsquo;</span>o cafe
            </span>
            <p className="mt-1.5 text-xs sm:text-sm tracking-wide text-cream/80">
              a warm, safe corner for you &amp; the cats
            </p>
          </div>

          <div className="mt-6 flex flex-row flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-7">
            <a
              href={CAFE_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 sm:gap-2 font-batolah text-base sm:text-xl tracking-wide text-cream transition-colors hover:text-oak"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 stroke-oak transition-transform duration-200 group-hover:-translate-y-0.5"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
                <circle cx="12" cy="11" r="2.2" />
              </svg>
              <span>{CAFE_INFO.address}</span>
            </a>

            <span aria-hidden="true" className="text-cream/30">
              &bull;
            </span>

            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 sm:gap-2 font-batolah text-base sm:text-xl tracking-wide text-cream transition-colors hover:text-oak"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 stroke-oak transition-transform duration-200 group-hover:-translate-y-0.5"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" className="fill-oak stroke-none" />
              </svg>
              <span>{CAFE_INFO.instagramHandle}</span>
            </a>
          </div>

          <div className="mt-8 w-full border-t-2 border-dashed border-cream/20 pt-5">
            <p className="text-xs tracking-wider text-cream/65">
              &copy; {new Date().getFullYear()} cat&rsquo;o cafe &bull; balikpapan
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}