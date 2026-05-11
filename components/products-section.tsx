'use client'

import { motion } from 'framer-motion'
import { ProductCard } from './product-card'
import { products } from '@/lib/products'

export function ProductsSection() {
  const menProducts = products.filter(p => p.category === 'men')
  const womenProducts = products.filter(p => p.category === 'women')

  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Men's Collection */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <span className="text-black text-sm tracking-[0.3em] uppercase mb-2 block">
              For Him
            </span>
            <h2 className="text-4xl md:text-5xl font-serif tracking-wide text-black">
              Men&apos;s Collection
            </h2>
            <div className="w-24 h-0.5 bg-black mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {menProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Women's Collection */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <span className="text-black text-sm tracking-[0.3em] uppercase mb-2 block">
              For Her
            </span>
            <h2 className="text-4xl md:text-5xl font-serif tracking-wide text-black">
              Women&apos;s Collection
            </h2>
            <div className="w-24 h-0.5 bg-black mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {womenProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
