import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

import cafeLatteImg from '../assets/products-img/cafe-latte.png'
import frenchToastImg from '../assets/products-img/french-toast.png'
import indomieGorengImg from '../assets/products-img/indomie-goreng.png'
import kentangGorengImg from '../assets/products-img/kentang-goreng.png'
import lycheeTeaImg from '../assets/products-img/lychee-tea.png'
import matchaLatteImg from '../assets/products-img/matcha-latte.png'
import pisangKejuImg from '../assets/products-img/pisang-keju.png'

gsap.registerPlugin(ScrollTrigger)

const MENU_ITEMS = [
  {
    id: 1,
    name: 'matcha latte',
    price: '27k',
    image: matchaLatteImg,
    tilt: -8,
    gridSpan: 'lg:col-span-4',
    offset: 'translate-y-0 sm:translate-y-0 lg:translate-y-0',
    bubblePos: '-top-3 left-0 sm:-top-4 sm:-left-2 -rotate-6',
    tailSide: 'bottom',
    tailAlign: 'left-5',
    bubbleTheme: 'bg-cream text-charcoal',
    tailFill: 'fill-cream',
  },
  {
    id: 2,
    name: 'catfe latte',
    price: '25k',
    image: cafeLatteImg,
    tilt: 7,
    gridSpan: 'lg:col-span-4',
    offset: 'translate-y-5 sm:translate-y-5 lg:translate-y-6',
    bubblePos: '-bottom-3 right-0 sm:-bottom-4 sm:-right-2 rotate-6',
    tailSide: 'top',
    tailAlign: 'right-6',
    bubbleTheme: 'bg-oak text-cream',
    tailFill: 'fill-oak',
  },
  {
    id: 3,
    name: 'lychee tea',
    price: '21k',
    image: lycheeTeaImg,
    tilt: -7,
    gridSpan: 'lg:col-span-4',
    offset: 'translate-y-0 sm:translate-y-0 lg:-translate-y-2',
    bubblePos: '-top-3 left-1 sm:left-auto sm:-top-4 sm:-right-2 rotate-6',
    tailSide: 'bottom',
    tailAlign: 'right-5',
    bubbleTheme: 'bg-mahogany text-cream',
    tailFill: 'fill-mahogany',
  },
  {
    id: 4,
    name: 'pisang keju',
    price: '25k',
    image: pisangKejuImg,
    tilt: 8,
    gridSpan: 'lg:col-span-3',
    offset: 'translate-y-5 sm:translate-y-0 lg:translate-y-2',
    bubblePos: '-bottom-3 right-1 sm:right-auto sm:-bottom-4 sm:-left-2 -rotate-6',
    tailSide: 'top',
    tailAlign: 'left-6',
    bubbleTheme: 'bg-cream text-mahogany',
    tailFill: 'fill-cream',
  },
  {
    id: 5,
    name: 'french toast',
    price: '23k',
    image: frenchToastImg,
    tilt: -7,
    gridSpan: 'lg:col-span-3',
    offset: 'translate-y-0 sm:translate-y-5 lg:translate-y-8',
    bubblePos: '-top-3 left-1 sm:-top-4 sm:left-auto sm:right-0 rotate-3',
    tailSide: 'bottom',
    tailAlign: 'left-6',
    bubbleTheme: 'bg-oak text-charcoal',
    tailFill: 'fill-oak',
  },
  {
    id: 6,
    name: 'indomie goreng',
    price: '20k',
    image: indomieGorengImg,
    tilt: 7,
    gridSpan: 'lg:col-span-3',
    offset: 'translate-y-5 sm:translate-y-0 lg:-translate-y-2',
    bubblePos: '-bottom-3 right-0 sm:-bottom-4 sm:-right-2 rotate-3',
    tailSide: 'top',
    tailAlign: 'right-6',
    bubbleTheme: 'bg-mahogany text-cream',
    tailFill: 'fill-mahogany',
  },
  {
    id: 7,
    name: 'kentang goreng',
    price: '22k',
    image: kentangGorengImg,
    tilt: -9,
    gridSpan: 'col-span-2 sm:col-span-3 lg:col-span-3',
    offset: 'mt-3 sm:mt-2 lg:mt-0 translate-y-0 sm:translate-y-0 lg:translate-y-5',
    bubblePos: '-top-3 -left-2 sm:-top-4 sm:-left-2 -rotate-3',
    tailSide: 'bottom',
    tailAlign: 'left-6',
    bubbleTheme: 'bg-cream text-charcoal',
    tailFill: 'fill-cream',
  },
]

const PRICELIST_CATEGORIES = [
  {
    title: 'Catfeine',
    accentClass: 'fill-oak/45',
    items: [
      { name: 'Ameowricano', price: '22k' },
      { name: 'Cat(e)spresso', price: '15k' },
      { name: 'Catfe Latte', price: '25k' },
      { name: 'Caramew Macchiato', price: '30k' },
      {
        name: 'Flavor Latte',
        price: '25k',
        flavors: ['Vanila', 'Hazelnut', 'Pandan', 'Aren', 'Rose', 'Roun'],
      },
    ],
  },
  {
    title: "Cat's Choice",
    accentClass: 'fill-[#E7A6A1]/55',
    items: [
      { name: 'Chocolate', price: '27k' },
      { name: 'Red Velvet', price: '27k' },
      { name: 'Matcha Latte', price: '27k' },
      { name: 'Matcha Blossom', price: '30k' },
      { name: 'Choco Blossom', price: '30k' },
      { name: 'Lychee Tea', price: '21k' },
      { name: 'Lemon Tea', price: '21k' },
      { name: 'Milk Tea', price: '23k' },
    ],
  },
  {
    title: 'Fresh Drinks',
    accentClass: 'fill-[#E8C86B]/55',
    items: [
      { name: 'Rose Lemonade', price: '22k' },
      { name: 'Virgin Mojito', price: '24k' },
      { name: 'Blue Sparkling Lemonade', price: '24k' },
      { name: 'Orange Juice', price: '22k' },
      { name: 'Air Mineral', price: '12k' },
    ],
  },
  {
    title: 'Foods',
    accentClass: 'fill-mahogany/25',
    items: [
      { name: 'Churus (For Cat)', price: '10k' },
      { name: 'Kentang Goreng', price: '22k' },
      { name: 'Roti Bakar', price: '23k' },
      { name: 'Indomie (G/K)', price: '20k' },
      { name: 'Singkong Goreng', price: '23k' },
      { name: 'Pisang Coklat Keju', price: '25k' },
      { name: 'Mix Platter', price: '30k' },
    ],
  },
]

const ADDITIONAL_ITEMS = [
  { name: 'Espresso', price: '5k' },
  { name: 'Syrup', price: '2k' },
  { name: '3D Art', price: '15k' },
]

function BlossomSplash({ className = 'fill-oak/45' }) {
  return (
    <svg
      viewBox="0 0 44 44"
      aria-hidden="true"
      className={`h-10 w-10 shrink-0 ${className}`}
    >
      <path d="M22 3 C26 10, 31 13, 38 11 C36 18, 38 23, 42 29 C34 29, 30 33, 28 40 C23 35, 19 35, 14 40 C12 33, 8 29, 2 27 C7 22, 8 17, 6 10 C13 12, 18 11, 22 3 Z" />
    </svg>
  )
}

function MiniPaw({ className = 'fill-oak/60' }) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true" className={`h-4 w-4 ${className}`}>
      <path d="M8 18 C7 14, 11 11, 14 11 C17 11, 21 14, 20 18 C20.5 21, 17 23, 14 22 C11 23, 7.5 21, 8 18 Z" />
      <circle cx="7.5" cy="10" r="2" />
      <circle cx="11.8" cy="7.2" r="2" />
      <circle cx="16.2" cy="7.2" r="2" />
      <circle cx="20.5" cy="10" r="2" />
    </svg>
  )
}

function PawDivider({ className = '' }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-4 ${className}`}>
      <span className="h-[1.5px] w-16 sm:w-28 bg-charcoal/15" />
      <div className="flex items-center gap-2">
        <MiniPaw className="fill-oak/75 -rotate-12" />
        <MiniPaw className="fill-mahogany/70 translate-y-[-3px]" />
        <MiniPaw className="fill-oak/75 rotate-12" />
      </div>
      <span className="h-[1.5px] w-16 sm:w-28 bg-charcoal/15" />
    </div>
  )
}

export default function MenuSection() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      gsap.from('.menu-heading', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      })

      gsap.from('.menu-sticker-item', {
        y: 32,
        opacity: 0,
        scale: 0.9,
        duration: 0.75,
        stagger: 0.08,
        ease: 'back.out(1.6)',
        scrollTrigger: {
          trigger: '.menu-grid',
          start: 'top 82%',
          once: true,
        },
      })

      gsap.from('.pricelist-col', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pricelist-section',
          start: 'top 84%',
          once: true,
        },
      })
    },
    { scope: sectionRef }
  )

  const handleStickerSpin = (e, tilt) => {
    const art = e.currentTarget.querySelector('.sticker-art')
    if (!art) return

    gsap.fromTo(
      art,
      {
        rotationY: 0,
        rotation: tilt,
        transformPerspective: 800,
      },
      {
        rotationY: 360,
        rotation: tilt,
        transformPerspective: 800,
        duration: 0.4,
        ease: 'power3.out',
        overwrite: true,
      }
    )
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="menu-title"
      className="relative left-1/2 -translate-x-1/2 w-[calc(100vw-1rem)] sm:w-[calc(100vw-2rem)] max-w-7xl py-8 sm:py-12"
    >
      <div className="menu-heading mb-12 sm:mb-16 lg:mb-20 flex flex-col items-center text-center">
        <h2
          id="menu-title"
          className="font-batolah text-5xl sm:text-6xl lg:text-7xl text-charcoal tracking-wide -rotate-1"
        >
          fav treats
        </h2>
        <p className="mt-1 text-sm sm:text-base text-mahogany/80">
          teman santai bareng anabul
        </p>
      </div>

      {/* Responsive Sticker Collage */}
      <div className="menu-grid mx-auto grid max-w-6xl grid-cols-2 place-items-center gap-x-1.5 gap-y-12 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-16 sm:px-1 lg:max-w-none lg:grid-cols-12 lg:gap-x-6 lg:gap-y-24">
        {MENU_ITEMS.map((item) => (
          <article
            key={item.id}
            onMouseEnter={(e) => handleStickerSpin(e, item.tilt)}
            onClick={(e) => handleStickerSpin(e, item.tilt)}
            className={`menu-sticker-item relative flex w-[45vw] max-w-[210px] sm:w-52 sm:max-w-none lg:w-60 xl:w-72 flex-col items-center cursor-pointer select-none ${item.gridSpan} ${item.offset}`}
          >
            <div
              className={`absolute z-20 drop-shadow-[2.5px_2.5px_0px_#231F1E] sm:drop-shadow-[3px_3px_0px_#231F1E] ${item.bubblePos}`}
            >
              <div
                className={`relative rounded-xl sm:rounded-2xl border-2 border-charcoal px-2.5 py-1 sm:px-4 sm:py-1.5 font-batolah ${item.bubbleTheme}`}
              >
                <div className="flex items-baseline gap-1.5 sm:gap-2 whitespace-nowrap">
                  <span className="text-[15px] sm:text-xl leading-none">{item.name}</span>
                  <span className="text-[13px] sm:text-lg font-bold opacity-85">{item.price}</span>
                </div>

                <svg
                  viewBox="0 0 20 12"
                  aria-hidden="true"
                  className={`pointer-events-none absolute h-2.5 w-4 sm:h-3 sm:w-5 ${item.tailAlign} ${
                    item.tailSide === 'top'
                      ? 'bottom-[calc(100%-1px)] rotate-180'
                      : 'top-[calc(100%-1px)]'
                  }`}
                >
                  <path
                    d="M1.5 0 L10 10.5 L18.5 0 Z"
                    className={item.tailFill}
                  />
                  <path
                    d="M1.5 1.5 L10 10.5 L18.5 1.5"
                    fill="none"
                    className="stroke-charcoal"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <img
              src={item.image}
              alt={item.name}
              style={{ transform: `rotate(${item.tilt}deg)` }}
              className="sticker-art aspect-square w-full object-contain drop-shadow-[0_10px_18px_rgba(35,31,30,0.16)]"
            />
          </article>
        ))}
      </div>

      {/* Open Editorial Cafe Pricelist */}
      <div className="pricelist-section mx-auto mt-20 sm:mt-28 lg:mt-36 w-full max-w-4xl px-2 sm:px-6">
        <PawDivider className="mb-12 sm:mb-14" />

        <div className="mb-12 sm:mb-14 flex flex-col items-center text-center">
          <h3 className="font-batolah text-4xl sm:text-5xl text-charcoal tracking-wide -rotate-1">
            full menu
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-mahogany/75">
            drinks, snacks &amp; treats for your furry friends
          </p>
        </div>

        {/* 2-Column Open Menu Sheet */}
        <div className="grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2 lg:gap-x-24">
          {PRICELIST_CATEGORIES.map((category) => (
            <div key={category.title} className="pricelist-col">
              <div className="relative mb-4 inline-flex items-center">
                <BlossomSplash className={category.accentClass} />
                <h4 className="font-batolah -ml-5 text-3xl sm:text-4xl text-charcoal tracking-wide">
                  {category.title}
                </h4>
              </div>

              <ul className="space-y-1.5">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="group rounded-xl px-2.5 py-1.5 -mx-2.5 transition-colors duration-200 hover:bg-oak/10"
                  >
                    <div className="flex items-baseline justify-between gap-3 text-sm sm:text-base text-charcoal">
                      <span className="font-medium tracking-wide transition-transform duration-200 group-hover:translate-x-1">
                        {item.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex-1 border-b border-dotted border-charcoal/20"
                      />
                      <span className="font-batolah text-lg sm:text-xl text-mahogany">
                        {item.price}
                      </span>
                    </div>

                    {item.flavors && (
                      <p className="mt-1 pl-0.5 text-xs sm:text-[13px] tracking-wide text-mahogany/85">
                        {item.flavors.join(' \u00B7 ')}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Clean Additional Bar */}
        <div className="pricelist-col mt-12 border-t border-dashed border-charcoal/25 pt-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h4 className="font-batolah text-2xl sm:text-3xl text-charcoal tracking-wide">
              Additional
            </h4>

            <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
              {ADDITIONAL_ITEMS.map((extra) => (
                <li
                  key={extra.name}
                  className="flex items-baseline gap-2 text-sm sm:text-base text-charcoal"
                >
                  <span className="h-1.5 w-1.5 self-center rounded-full bg-oak" />
                  <span className="font-medium">{extra.name}</span>
                  <span className="font-batolah text-lg sm:text-xl text-mahogany">
                    {extra.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <PawDivider className="mt-12 sm:mt-14" />
      </div>
    </section>
  )
}