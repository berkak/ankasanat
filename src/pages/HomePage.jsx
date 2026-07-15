import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import HomeBlogPreview from '../components/HomeBlogPreview'
import Salon from '../components/Salon'
import Reviews from '../components/Reviews'
import ContactSection from '../components/ContactSection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <HomeBlogPreview />
      <Salon />
      <Reviews />
      <ContactSection />
    </>
  )
}
