'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export function PromoBanner() {
  return (
    <section className="py-24 relative overflow-hidden bg-black">
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif tracking-wide mb-4 text-white">
            Exclusive Fragrance Collection
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-xl mx-auto">
            Crafted for elegance and timeless identity
          </p>
          <Link
            href="/offers"
            className="inline-block px-10 py-4 bg-white text-black font-semibold tracking-wider text-sm uppercase rounded-sm transition-all duration-300 hover:bg-gray-100"
          >
            View All Offers
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
