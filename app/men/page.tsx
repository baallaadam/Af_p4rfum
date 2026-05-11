'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { ProductCard } from '@/components/product-card'
import { products, bundles } from '@/lib/products'
import { Gift, Sparkles, Crown } from 'lucide-react'

export default function MenStorePage() {
  const menProducts = products.filter(p => p.category === 'men')
  const menBundles = bundles.filter(b => b.category === 'men')

  const getIcon = (count: number) => {
    if (count === 6) return <Crown className="w-6 h-6 text-black" />
    if (count === 5) return <Sparkles className="w-6 h-6 text-black" />
    return <Gift className="w-6 h-6 text-black" />
  }

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-36 pb-16">
        {/* Back Button */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-black transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-black text-sm tracking-[0.3em] uppercase mb-2 block">
            For Him
          </span>
          <h1 className="text-5xl md:text-6xl font-serif tracking-wide text-black">
            Men&apos;s Collection
          </h1>
          <div className="w-24 h-0.5 bg-black mx-auto mt-4" />
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Discover our exclusive collection of luxury inspired fragrances crafted for the modern gentleman
          </p>
        </motion.div>

        {/* Bundle Offers Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-serif text-black text-center mb-6">Special Bundle Offers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {menBundles.map((bundle) => (
              <Link key={bundle.id} href={`/offers?bundle=${bundle.id}`}>
                <div className="relative bg-gray-50 rounded-lg p-5 black-border-glow transition-all duration-300 hover:scale-[1.02]">
                  {bundle.badge && (
                    <span className="absolute top-2 right-2 px-2 py-1 text-xs font-bold rounded-sm bg-black text-white">
                      {bundle.badge === 'best-deal' ? 'Best Deal' : 'Luxury'}
                    </span>
                  )}
                  <div className="flex items-center gap-3">
                    {getIcon(bundle.count)}
                    <div>
                      <h3 className="text-black font-semibold">{bundle.name}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-black font-bold">{bundle.price} MAD</span>
                        <span className="text-gray-400 text-sm line-through">{bundle.originalPrice} MAD</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {menProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
