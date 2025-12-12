import Navigation from './components/Navigation'
import HeroSection from './components/HeroSection'
import ServicesSection from './components/ServicesSection'
import PackagesSection from './components/PackagesSection'
import PortfolioSection from './components/PortfolioSection'
import TestimonialSection from './components/TestimonialSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  const handleNavClick = (href: string) => {
    // Smooth scroll is handled by the href attribute
    // This is just for any additional logic if needed
    console.log('Navigating to:', href)
  }

  return (
    <div className="w-full overflow-hidden bg-white">
      <Navigation onNavClick={handleNavClick} />
      <HeroSection />
      <ServicesSection />
      <PackagesSection />
      <PortfolioSection />
      <TestimonialSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
