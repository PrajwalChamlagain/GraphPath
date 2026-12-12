import Navbar from '../components/Layout/Navbar'
import Footer from '../components/Layout/Footer'
import HeroSection from '../components/Home/HeroSection'
import FeatureStrip from '../components/Home/FeatureStrip'
import AlgorithmSection from '../components/Home/AlgorithmSection'
import './home.css'

export default function Home() {
  return (
    <div className="font-body relative min-h-screen overflow-x-clip bg-[#FFF9F3] text-[#30202F]">
      {/* Soft decorative background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-[55%] h-105 w-105 rounded-full bg-[#EFE6FA] opacity-60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-[40%] h-105 w-105 rounded-full bg-[#FBE9DB] opacity-70 blur-3xl"
      />

      <div className="relative">
        <Navbar />
        <main>
          <HeroSection />
          <FeatureStrip />
          <AlgorithmSection />
        </main>
        <Footer />
      </div>
    </div>
  )
}