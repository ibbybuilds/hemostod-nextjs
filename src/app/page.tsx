import Hero from '@/components/sections/Hero'
import Header from '@/components/layout/Header'
import AboutUs from '@/components/sections/AboutUs'
import CompanyOverview from '@/components/sections/CompanyOverview'
import Technology from '@/components/sections/Technology'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <AboutUs />
      <CompanyOverview />
      <Technology />
      {/* Other sections will be added progressively */}
    </main>
  )
}
