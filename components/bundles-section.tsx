'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Gift, Sparkles, Crown } from 'lucide-react'
import { bundles } from '@/lib/products'

export function BundlesSection() {
  const menBundles = bundles.filter(b => b.category === 'men')
  const womenBundles = bundles.filter(b => b.category === 'women')

  const getIcon = (count: number) => {
    if (count === 6) return <Crown className="w-8 h-8 text-black" />
    if (count === 5) return <Sparkles className="w-8 h-8 text-black" />
    return <Gift className="w-8 h-8 text-black" />
  }

  const BundleCard = ({ bundle, index }: { bundle: typeof bundles[0], index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link href={`/offers?bundle=${bundle.id}`}>
        <div className="relative bg-white rounded-lg p-6 black-border-glow transition-all duration-500 hover:scale-[1.02] h-full">
          {/* Badge */}
          {bundle.badge && (
            <div className="absolute top-3 right-3 px-3 py-1 bg-black text-white text-xs font-bold uppercase rounded-sm">
              {bundle.badge === 'best-deal' ? 'Best Deal' : 'Luxury'}
            </div>
          )}

          <div className="text-center">
            {/* Icon */}
            <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100">
              {getIcon(bundle.count)}
            </div>

            {/* Name */}
            <h3 className="text-xl font-serif text-black mb-2 tracking-wide">
              {bundle.name}
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-500 mb-4">
              {bundle.description}
            </p>

            {/* Price */}
            <div className="mb-4">
              <span className="text-3xl font-bold text-black">{bundle.price} MAD</span>
              <span className="text-sm text-gray-400 line-through ml-2">{bundle.originalPrice} MAD</span>
            </div>

            {/* Savings */}
            <div className="text-sm text-black mb-4">
              Save {bundle.originalPrice - bundle.price} MAD
            </div>

            {/* Button */}
            <button className="w-full py-3 black-btn text-sm uppercase tracking-wider font-semibold rounded-sm">
              Select Fragrances
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  )

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-black text-sm tracking-[0.3em] uppercase mb-2 block">
            Exclusive Offers
          </span>
          <h2 className="text-4xl md:text-5xl font-serif tracking-wide text-black">
            Bundle & Save
          </h2>
          <div className="w-24 h-0.5 bg-black mx-auto mt-4" />
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Create your perfect collection with our exclusive bundle offers
          </p>
        </motion.div>

        {/* Men's Bundles */}
        <div className="mb-16">
          <h3 className="text-2xl font-serif text-center text-black mb-8">Men&apos;s Bundles</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {menBundles.map((bundle, index) => (
              <BundleCard key={bundle.id} bundle={bundle} index={index} />
            ))}
          </div>
        </div>

        {/* Women's Bundles */}
        <div>
          <h3 className="text-2xl font-serif text-center text-black mb-8">Women&apos;s Bundles</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {womenBundles.map((bundle, index) => (
              <BundleCard key={bundle.id} bundle={bundle} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
