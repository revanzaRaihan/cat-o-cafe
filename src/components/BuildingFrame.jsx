import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import heroCafe from '../assets/hero-cafe.jpg'
import heroVideo from '../assets/hero-cafe-enhanced.mp4'

function getCafeOpenStatus() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Makassar',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(new Date())

  const weekday = parts.find((p) => p.type === 'weekday')?.value
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0) % 24
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
  const totalMinutes = hour * 60 + minute

  return weekday !== 'Mon' && totalMinutes >= 12 * 60 && totalMinutes < 22 * 60
}

export default function BuildingFrame({ isReady = true, onVideoReady }) {
  const containerRef = useRef(null)
  const frameRef = useRef(null)
  const videoRef = useRef(null)
  const hasNotifiedRef = useRef(false)
  const isInViewRef = useRef(true)
  const [isOpen, setIsOpen] = useState(getCafeOpenStatus)
  const [videoLoaded, setVideoLoaded] = useState(false)
  const [frameSize, setFrameSize] = useState({ width: 1280, height: 680 })

  const notifyReady = () => {
    if (hasNotifiedRef.current) return
    hasNotifiedRef.current = true
    onVideoReady?.()
  }

  const handleVideoLoaded = () => {
    setVideoLoaded(true)
    notifyReady()
  }

  useEffect(() => {
    const video = videoRef.current
    const frame = frameRef.current
    if (!video || !frame) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      notifyReady()
      return
    }

    if (video.readyState >= 2) {
      handleVideoLoaded()
    }

    let scrollTimeout

    const handleScroll = () => {
      if (!video.paused) video.pause()
      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(() => {
        if (isInViewRef.current) {
          video.play().catch(() => {})
        }
      }, 140)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.05 }
    )

    observer.observe(frame)
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      clearTimeout(scrollTimeout)
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
      video.pause()
    }
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setIsOpen(getCafeOpenStatus())
    }, 30000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const el = frameRef.current
    if (!el) return

    const updateSize = () => {
      const { width, height } = el.getBoundingClientRect()
      if (width > 0 && height > 0) {
        setFrameSize({ width, height })
      }
    }

    updateSize()

    const observer = new ResizeObserver(updateSize)
    observer.observe(el)

    return () => observer.disconnect()
  }, [])

  useGSAP(
    () => {
      if (!isReady) return

      const tl = gsap.timeline({ delay: 0.2 })

      tl.from('.building-enter', {
        y: -24,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
      })
        .from(
          '.brand-piece',
          {
            y: 20,
            opacity: 0,
            rotation: -5,
            duration: 0.65,
            stagger: 0.1,
            ease: 'back.out(1.7)',
          },
          '-=0.45'
        )
        .from(
          '.status-badge-enter',
          {
            scale: 0.7,
            opacity: 0,
            rotation: 6,
            duration: 0.55,
            ease: 'back.out(2)',
          },
          '-=0.3'
        )
        .from(
          '.schedule-enter',
          {
            y: 12,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
          },
          '-=0.35'
        )
    },
    { scope: containerRef, dependencies: [isReady] }
  )

  const handleLetterJump = (e) => {
    const target = e.currentTarget
    const tilt = gsap.utils.random(-6, 6)

    gsap.killTweensOf(target)
    gsap.to(target, {
      keyframes: [
        { y: -16, rotation: tilt, duration: 0.16, ease: 'power2.out' },
        { y: 0, rotation: 0, duration: 0.26, ease: 'back.out(2.2)' },
      ],
    })
  }

  const handleCatBoop = (e) => {
    gsap.fromTo(
      e.currentTarget,
      { rotation: -14, scale: 1.18 },
      { rotation: 0, scale: 1, duration: 0.55, ease: 'elastic.out(1, 0.4)' }
    )
  }

  const renderJumpWord = (word) =>
    word.split('').map((char, index) => (
      <span
        key={`${char}-${index}`}
        onMouseEnter={handleLetterJump}
        className="inline-block cursor-pointer"
      >
        {char}
      </span>
    ))

  const textStrokeStyle = {
    WebkitTextStroke: 'clamp(5px, 0.75vw, 10px) #231F1E',
    paintOrder: 'stroke fill',
    textShadow: '0 6px 0 #231F1E',
  }

  const isDesktop = frameSize.width >= 640
  const rx = frameSize.width / 2
  const ry = frameSize.height * (isDesktop ? 0.36 : 0.24)
  const curveOffset = isDesktop ? 34 : 26
  const cy = frameSize.height - ry
  const arcRx = rx + curveOffset
  const arcRy = ry + curveOffset
  const curvePath = `M ${-curveOffset} ${cy} A ${arcRx} ${arcRy} 0 0 0 ${frameSize.width + curveOffset} ${cy}`

  return (
    <section
      ref={containerRef}
      aria-label="Cat O Cafe Hero"
      className="building-enter relative w-full pb-10 sm:pb-14"
    >
      <div
        ref={frameRef}
        className="relative flex h-[500px] sm:h-[620px] md:h-[680px] w-full items-center justify-center overflow-hidden bg-charcoal"
      >
        {!videoLoaded && (
          <img
            src={heroCafe}
            alt=""
            aria-hidden="true"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        <video
          ref={videoRef}
          src={heroVideo}
          preload="metadata"
          loop
          muted
          playsInline
          disablePictureInPicture
          onLoadedData={handleVideoLoaded}
          onError={notifyReady}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            videoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/55 to-mahogany/75"
        />

        {/* Curved bottom mask without forcing Chromium border-radius video re-compositing */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{ height: `${ry}px` }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 w-full fill-cream"
        >
          <path d="M 0 0 A 50 100 0 0 0 100 0 L 100 100 L 0 100 Z" />
        </svg>

        <div className="relative z-20 -mt-6 sm:-mt-10 inline-flex flex-col items-center px-6 select-none">
          <div
            style={textStrokeStyle}
            className="inline-flex flex-col items-center font-batolah text-cream leading-none"
          >
            <div className="flex items-center gap-3 sm:gap-5 text-[15vw] sm:text-9xl md:text-[10.5rem] lg:text-[12rem]">
              <span className="brand-piece inline-flex -rotate-3">
                {renderJumpWord('cat')}
              </span>
              <span className="brand-piece inline-block text-oak -translate-y-2 sm:-translate-y-4 md:-translate-y-5">
                <span
                  onMouseEnter={handleLetterJump}
                  className="inline-block cursor-pointer"
                >
                  &rsquo;
                </span>
              </span>
              <span className="brand-piece inline-flex rotate-2">
                {renderJumpWord('o')}
              </span>

              <button
                type="button"
                onClick={handleCatBoop}
                aria-label="Cat O Cafe mascot"
                className="brand-piece ml-1 sm:ml-3 inline-flex cursor-pointer items-center justify-center focus:outline-none"
              >
                <svg
                  viewBox="0 0 84 64"
                  fill="none"
                  className="w-[18vw] sm:w-32 md:w-40 lg:w-48 h-auto overflow-visible"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* Outline Stroke */}
                  <g className="stroke-charcoal" strokeWidth="8.5">
                    <path d="M22 26 L26 10 L37 22" />
                    <path d="M47 22 L58 10 L62 26" />
                    <path d="M37 22 Q42 20 47 22" />
                    <circle cx="33" cy="34" r="2.2" className="fill-charcoal" />
                    <circle cx="51" cy="34" r="2.2" className="fill-charcoal" />
                    <path d="M40 39 L44 39 L42 42 Z" className="fill-charcoal" />
                    <path d="M38 45 Q42 48 46 45" />
                    <path d="M10 34 L22 36" />
                    <path d="M12 42 L23 41" />
                    <path d="M62 36 L74 34" />
                    <path d="M61 41 L72 42" />
                  </g>

                  {/* Main Inner Stroke */}
                  <g className="stroke-cream" strokeWidth="3.2">
                    <path d="M22 26 L26 10 L37 22" />
                    <path d="M47 22 L58 10 L62 26" />
                    <path d="M37 22 Q42 20 47 22" />
                    <circle cx="33" cy="34" r="2.2" className="fill-cream stroke-none" />
                    <circle cx="51" cy="34" r="2.2" className="fill-cream stroke-none" />
                    <path d="M40 39 L44 39 L42 42 Z" className="fill-oak stroke-oak" />
                    <path d="M38 45 Q42 48 46 45" strokeWidth="2.6" />
                    <path d="M10 34 L22 36" strokeWidth="2.5" />
                    <path d="M12 42 L23 41" strokeWidth="2.5" />
                    <path d="M62 36 L74 34" strokeWidth="2.5" />
                    <path d="M61 41 L72 42" strokeWidth="2.5" />
                  </g>
                </svg>
              </button>
            </div>

            <div className="brand-piece inline-flex self-end pr-2 sm:pr-6 -mt-2 sm:-mt-4 md:-mt-6 text-[15vw] sm:text-9xl md:text-[10.5rem] lg:text-[12rem] rotate-2">
              {renderJumpWord('cafe')}
            </div>
          </div>

          {/* Open / Closed Tag Layered on Bottom-Right Corner of Brand Name */}
          <div
            role="status"
            aria-live="polite"
            className={`status-badge-enter absolute -bottom-3 right-3 sm:-bottom-4 sm:right-6 z-30 -rotate-3 inline-flex items-center gap-1.5 sm:gap-2 rounded-2xl border-2 border-charcoal px-3.5 py-1 sm:px-4 sm:py-1.5 font-batolah text-sm sm:text-lg tracking-wider shadow-[3px_3px_0px_#231F1E] ${
              isOpen ? 'bg-cream text-charcoal' : 'bg-mahogany text-cream'
            }`}
          >
            <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
              {isOpen && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              )}
              <span
                className={`relative inline-flex h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full ${
                  isOpen ? 'bg-emerald-500' : 'bg-cream/50'
                }`}
              />
            </span>
            <span>{isOpen ? 'OPEN' : 'CLOSED'}</span>
          </div>
        </div>
      </div>

      {/* Curved Schedule Text Following Bottom Video Edge */}
      <svg
        viewBox={`0 0 ${frameSize.width} ${frameSize.height + curveOffset + 24}`}
        aria-hidden="true"
        className="schedule-enter pointer-events-none absolute top-0 left-0 z-20 w-full h-auto overflow-visible select-none"
      >
        <defs>
          <path id="hero-schedule-curve" d={curvePath} fill="none" />
        </defs>
        <text className="font-batolah fill-charcoal text-sm sm:text-lg md:text-xl tracking-[0.14em] sm:tracking-[0.2em]">
          <textPath
            href="#hero-schedule-curve"
            startOffset="50%"
            textAnchor="middle"
          >
            selasa &ndash; minggu &bull; 12.00 &ndash; 22.00 &bull; senin tutup
          </textPath>
        </text>
      </svg>

      <span className="sr-only">
        Selasa sampai Minggu, jam 12.00 sampai 22.00, Senin tutup.
      </span>
    </section>
  )
}