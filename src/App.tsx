import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScrollStory from './components/ScrollStory'
import InteractiveDemo from './components/InteractiveDemo'
import Features from './components/Features'
import DownloadSection from './components/DownloadSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-aurora bg-noise">
      <Navbar />
      <main>
        <Hero />
        <ScrollStory />
        <InteractiveDemo />
        <Features />
        <DownloadSection />
      </main>
      <Footer />
    </div>
  )
}