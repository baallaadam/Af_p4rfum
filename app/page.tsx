import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { ProductsSection } from '@/components/products-section'
import { BundlesSection } from '@/components/bundles-section'
import { PromoBanner } from '@/components/promo-banner'
import { ReviewsSection } from '@/components/reviews-section'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export default function Home() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      <HeroSection />
      <ProductsSection />
      <PromoBanner />
      <BundlesSection />
      <ReviewsSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
