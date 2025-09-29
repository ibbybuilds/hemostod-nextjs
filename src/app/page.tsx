import Hero from '@/components/sections/Hero'
import Technology from '@/components/sections/Technology'
import About from '@/components/sections/About'
import Team from '@/components/sections/Team'
import News from '@/components/sections/News'
import Partners from '@/components/sections/Partners'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Technology />
      <About />
      <Team />
      <News />
      <Partners />
      <Footer />
    </main>
  )
}
