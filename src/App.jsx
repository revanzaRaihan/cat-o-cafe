import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AbstractBg from './components/AbstractBg'
import BuildingFrame from './components/BuildingFrame'
import MenuSection from './components/MenuSection'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import cafeIcon from './assets/icons/cafe-icon.jpg'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [isReady, setIsReady] = useState(false)
  const [showLoader, setShowLoader] = useState(true)
  const lenisRef = useRef(null)

  useEffect(() => {
    const links = document.querySelectorAll("link[rel*='icon']")
    if (links.length > 0) {
      links.forEach((link) => {
        link.type = 'image/jpeg'
        link.href = cafeIcon
      })
    } else {
      const link = document.createElement('link')
      link.rel = 'icon'
      link.type = 'image/jpeg'
      link.href = cafeIcon
      document.head.appendChild(link)
    }
  }, [])

  // Fallback maksimal 3.5 detik supaya tidak stuck di koneksi lambat
  useEffect(() => {
    const fallback = setTimeout(() => {
      setIsReady(true)
    }, 3500)

    return () => clearTimeout(fallback)
  }, [])

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.045,
      wheelMultiplier: 0.7,
      touchMultiplier: 1.1,
      smoothWheel: true,
    })

    lenisRef.current = lenis
    lenis.stop()
    lenis.on('scroll', ScrollTrigger.update)

    const syncTicker = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(syncTicker)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(syncTicker)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (isReady) {
      lenisRef.current?.start()
    }
  }, [isReady])

  return (
    <main className="relative isolate min-h-[250vh] overflow-x-clip bg-cream text-charcoal">
      {showLoader && (
        <LoadingScreen
          isReady={isReady}
          onExited={() => setShowLoader(false)}
        />
      )}

      <AbstractBg />

      {/* Full-bleed dari atas layar, menyatu dengan header/title */}
      <BuildingFrame
        isReady={isReady}
        onVideoReady={() => setIsReady(true)}
      />

      {/* Konten di bawahnya baru dibatasi max-w */}
      <div className="mx-auto flex max-w-5xl flex-col gap-24 px-6 py-16">
        <MenuSection />
      </div>

      <Footer />
    </main>
  )
}