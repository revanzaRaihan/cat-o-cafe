import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const BLOB_SHAPES = {
  bean: {
    viewBox: '0 0 200 200',
    from: 'M 118,28 C 154,20 182,54 176,98 C 170,142 144,174 96,172 C 48,170 24,134 30,88 C 36,42 82,36 118,28 Z',
    to: 'M 110,24 C 148,18 182,58 178,104 C 174,150 140,178 92,174 C 44,170 22,140 26,94 C 30,48 72,30 110,24 Z',
  },
  cloud: {
    viewBox: '0 0 240 240',
    from: 'M 120,28 C 144,28 145,54 160,65 C 175,76 202,68 209,91 C 216,114 191,124 185,141 C 179,158 192,179 173,193 C 154,207 138,190 120,190 C 102,190 84,210 65,196 C 46,182 62,158 56,141 C 50,124 26,115 33,92 C 40,69 65,76 80,65 C 95,54 96,28 120,28 Z',
    to: 'M 120,34 C 144,34 147,51 162,62 C 177,73 206,67 213,90 C 220,113 188,123 182,140 C 176,157 195,183 176,197 C 157,211 138,186 120,186 C 102,186 87,205 68,191 C 49,177 58,159 52,142 C 46,125 21,113 28,90 C 35,67 67,79 82,68 C 97,57 96,34 120,34 Z',
  },
  wavy3: {
    viewBox: '0 0 220 220',
    from: 'M 110,28 C 138,28 147,66 157,83 C 167,100 198,129 184,153 C 170,177 130,166 110,166 C 90,166 51,176 37,152 C 23,128 53,100 63,83 C 73,66 82,28 110,28 Z',
    to: 'M 110,22 C 138,22 143,68 153,85 C 163,102 193,126 179,150 C 165,174 130,170 110,170 C 90,170 48,178 34,154 C 20,130 55,101 65,84 C 75,67 82,22 110,22 Z',
  },
  pebble: {
    viewBox: '0 0 200 200',
    from: 'M 104,24 C 148,26 180,62 176,106 C 172,150 142,178 96,176 C 50,174 22,140 24,96 C 26,52 60,22 104,24 Z',
    to: 'M 96,22 C 140,20 176,54 178,98 C 180,142 150,174 104,178 C 58,182 26,148 22,104 C 18,60 52,24 96,22 Z',
  },
  squircle4: {
    viewBox: '0 0 220 220',
    from: 'M 110,28 C 134,28 142,52 155,65 C 168,78 196,86 196,110 C 196,134 167,141 154,154 C 141,167 134,190 110,190 C 86,190 76,170 63,157 C 50,144 26,134 26,110 C 26,86 53,79 66,66 C 79,53 86,28 110,28 Z',
    to: 'M 110,24 C 134,24 139,55 152,68 C 165,81 190,86 190,110 C 190,134 170,144 157,157 C 144,170 134,195 110,195 C 86,195 79,167 66,154 C 53,141 22,134 22,110 C 22,86 50,76 63,63 C 76,50 86,24 110,24 Z',
  },
}

const BACKGROUND_BLOBS = [
  // TOP AREA: Huge Oak Bean + Tiny & Small Floating Pebbles
  {
    shape: 'bean',
    position: '-top-24 -right-32',
    size: 'w-[420px] md:w-[660px]',
    fill: 'fill-oak/35',
    rotate: 'rotate-12',
    parallax: 'parallax-slow',
  },
  {
    shape: 'pebble',
    position: 'top-20 left-6 md:left-16',
    size: 'w-20 md:w-28',
    fill: 'fill-mahogany/20',
    rotate: 'rotate-[32deg]',
    parallax: 'parallax-fast',
  },
  {
    shape: 'bean',
    position: 'top-44 left-24 md:left-48',
    size: 'w-8 md:w-12',
    fill: 'fill-oak/65',
    rotate: '-rotate-12',
    parallax: 'parallax-fast',
  },
  {
    shape: 'cloud',
    position: 'top-48 right-12 md:right-40',
    size: 'w-24 md:w-36',
    fill: 'fill-[#E8C86B]/50',
    rotate: '-rotate-12',
    parallax: 'parallax-medium',
  },
  {
    shape: 'pebble',
    position: 'top-36 right-40 md:right-[22rem]',
    size: 'w-7 md:w-10',
    fill: 'fill-mahogany/55',
    rotate: 'rotate-45',
    parallax: 'parallax-fast',
  },

  // UPPER-MID AREA: Medium Blush Wavy + Small Accents
  {
    shape: 'wavy3',
    position: 'top-[17%] -left-16 md:-left-12',
    size: 'w-48 md:w-72',
    fill: 'fill-[#E7A6A1]/35',
    rotate: '-rotate-12',
    parallax: 'parallax-medium',
  },
  {
    shape: 'pebble',
    position: 'top-[22%] left-32 md:left-64',
    size: 'w-10 md:w-14',
    fill: 'fill-[#E7A6A1]/65',
    rotate: 'rotate-12',
    parallax: 'parallax-fast',
  },
  {
    shape: 'squircle4',
    position: 'top-[24%] right-6 md:right-24',
    size: 'w-16 md:w-24',
    fill: 'fill-oak/45',
    rotate: 'rotate-[22deg]',
    parallax: 'parallax-fast',
  },

  // MIDDLE AREA: Huge Sand Cloud + Medium Right Amoeba + Tiny Dots
  {
    shape: 'cloud',
    position: 'top-[33%] -left-36 md:-left-40',
    size: 'w-[440px] md:w-[680px]',
    fill: 'fill-[#EAE0D0]',
    rotate: '-rotate-6',
    parallax: 'parallax-slow',
  },
  {
    shape: 'squircle4',
    position: 'top-[42%] -right-20 md:-right-16',
    size: 'w-52 md:w-80',
    fill: 'fill-oak/25',
    rotate: 'rotate-[18deg]',
    parallax: 'parallax-medium',
  },
  {
    shape: 'wavy3',
    position: 'top-[48%] right-28 md:right-64',
    size: 'w-16 md:w-24',
    fill: 'fill-[#E7A6A1]/50',
    rotate: 'rotate-[28deg]',
    parallax: 'parallax-fast',
  },
  {
    shape: 'pebble',
    position: 'top-[52%] right-14 md:right-44',
    size: 'w-7 md:w-10',
    fill: 'fill-mahogany/50',
    rotate: '-rotate-12',
    parallax: 'parallax-fast',
  },

  // LOWER-MID AREA (Flanking Pricelist): Large Sand Pebble + Small Oak & Mustard Blobs
  {
    shape: 'pebble',
    position: 'top-[64%] -left-28 md:-left-32',
    size: 'w-[380px] md:w-[580px]',
    fill: 'fill-[#EAE0D0]/90',
    rotate: 'rotate-12',
    parallax: 'parallax-slow',
  },
  {
    shape: 'bean',
    position: 'top-[62%] left-24 md:left-56',
    size: 'w-14 md:w-20',
    fill: 'fill-oak/45',
    rotate: '-rotate-[28deg]',
    parallax: 'parallax-fast',
  },
  {
    shape: 'pebble',
    position: 'top-[74%] right-8 md:right-24',
    size: 'w-20 md:w-28',
    fill: 'fill-[#E8C86B]/45',
    rotate: 'rotate-[16deg]',
    parallax: 'parallax-medium',
  },
  {
    shape: 'bean',
    position: 'top-[71%] right-28 md:right-56',
    size: 'w-8 md:w-11',
    fill: 'fill-oak/60',
    rotate: 'rotate-45',
    parallax: 'parallax-fast',
  },

  // BOTTOM AREA: Medium Mahogany Bean + Medium Mustard Cloud + Tiny Pebbles
  {
    shape: 'bean',
    position: 'bottom-28 -right-14 md:-right-12',
    size: 'w-48 md:w-72',
    fill: 'fill-mahogany/85',
    rotate: '-rotate-[20deg]',
    parallax: 'parallax-slow',
  },
  {
    shape: 'cloud',
    position: 'bottom-36 left-4 md:left-16',
    size: 'w-40 md:w-64',
    fill: 'fill-[#E8C86B]/35',
    rotate: 'rotate-6',
    parallax: 'parallax-medium',
  },
  {
    shape: 'squircle4',
    position: 'bottom-64 right-28 md:right-60',
    size: 'w-12 md:w-16',
    fill: 'fill-charcoal/15',
    rotate: 'rotate-12',
    parallax: 'parallax-fast',
  },
  {
    shape: 'pebble',
    position: 'bottom-24 left-36 md:left-72',
    size: 'w-9 md:w-12',
    fill: 'fill-[#E7A6A1]/60',
    rotate: '-rotate-12',
    parallax: 'parallax-fast',
  },
]

export default function AbstractBg() {
  const bgRef = useRef(null)

  useGSAP(
    () => {
      Object.entries(BLOB_SHAPES).forEach(([key, shape], index) => {
        gsap.to(`.morph-${key}`, {
          attr: { d: shape.to },
          duration: 6.5 + index * 0.8,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
      })

      gsap.to('.fluid-float', {
        y: '+=16',
        x: '+=8',
        rotation: '+=3',
        duration: 5.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: {
          each: 0.45,
          from: 'random',
        },
      })

      gsap.to('.parallax-slow', {
        y: -95,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
        },
      })

      gsap.to('.parallax-medium', {
        y: -140,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.9,
        },
      })

      gsap.to('.parallax-fast', {
        y: -185,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
        },
      })
    },
    { scope: bgRef }
  )

  return (
    <div
      ref={bgRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {BACKGROUND_BLOBS.map((blob, idx) => {
        const shapeDef = BLOB_SHAPES[blob.shape]
        return (
          <div
            key={idx}
            className={`${blob.parallax} absolute ${blob.position} ${blob.size} ${blob.rotate}`}
          >
            <svg
              viewBox={shapeDef.viewBox}
              className={`fluid-float h-auto w-full ${blob.fill}`}
            >
              <path className={`morph-${blob.shape}`} d={shapeDef.from} />
            </svg>
          </div>
        )
      })}
    </div>
  )
}