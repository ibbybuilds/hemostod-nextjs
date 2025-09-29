import Hero from '@/components/sections/Hero'
import Header from '@/components/layout/Header'
import AboutUs from '@/components/sections/AboutUs'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <AboutUs />
      {/* Other sections will be added progressively */}
    </main>
  )
}
