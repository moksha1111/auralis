import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Architecture from './components/Architecture.jsx'
import Acoustics from './components/Acoustics.jsx'
import Specs from './components/Specs.jsx'
import Press from './components/Press.jsx'
import PreOrder from './components/PreOrder.jsx'
import Footer from './components/Footer.jsx'
import PreOrderButton from './components/PreOrderButton.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-bone text-ink">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Architecture />
        <Acoustics />
        <Specs />
        <Press />
        <PreOrder />
      </main>
      <Footer />
      <PreOrderButton />
    </div>
  )
}
