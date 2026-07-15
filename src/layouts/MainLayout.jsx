import MobileTopBar from '../components/MobileTopBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
import SeoHead from '../components/SeoHead'
import LocalBusinessSchema from '../components/LocalBusinessSchema'
import PageTransition from '../components/PageTransition'

export default function MainLayout() {
  return (
    <>
      <SeoHead />
      <LocalBusinessSchema />
      <MobileTopBar />
      <Header />
      <main>
        <PageTransition />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
