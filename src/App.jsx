import Header from './components/Header'
import Hero from './components/Hero'
import HowToGet from './components/HowToGet'
import Offers from './components/Offers'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-8 w-full min-h-screen flex flex-col relative overflow-hidden">
      <Header />
      <main className="flex-grow">
        <Hero />
        <HowToGet />
        <Offers />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}

export default App
