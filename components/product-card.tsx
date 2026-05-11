'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Star } from 'lucide-react'
import type { Product } from '@/lib/products'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${
          i < Math.floor(rating)
            ? 'fill-black text-black'
            : i < rating
            ? 'fill-black/50 text-black'
            : 'text-gray-300'
        }`}
      />
    ))
  }

  const getBadgeColor = (badge?: string) => {
    switch (badge) {
      case 'new':
        return 'bg-black text-white'
      case 'bestseller':
        return 'bg-black text-white'
      case 'promo':
        return 'bg-black text-white'
      default:
        return ''
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link href={`/product/${product.id}`}>
        <div className="relative bg-white rounded-lg overflow-hidden black-border-glow transition-all duration-500 hover:scale-[1.02]">
          {/* Badge */}
          {product.badge && (
            <div className={`absolute top-3 left-3 z-10 px-3 py-1 ${getBadgeColor(product.badge)} text-xs font-bold uppercase rounded-sm`}>
              {product.badge === 'bestseller' ? 'Best Seller' : product.badge}
            </div>
          )}

          {/* Image */}
          <div className="relative aspect-square bg-gray-50 p-8">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Info */}
          <div className="p-5 bg-white">
            <h3 className="text-lg font-serif text-black mb-1 tracking-wide">
              {product.name}
            </h3>
            <p className="text-sm text-gray-500 mb-3">{product.subtitle}</p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex gap-0.5">{renderStars(product.rating)}</div>
              <span className="text-xs text-gray-400">({product.reviews})</span>
            </div>

            {/* Price & Size */}
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xl font-bold text-black">{product.price} MAD</span>
              </div>
              <span className="text-xs text-gray-500">{product.type}</span>
            </div>

            {/* View Details Button */}
            <button className="mt-4 w-full py-3 border border-black text-black text-sm uppercase tracking-wider font-semibold rounded-sm transition-all duration-300 hover:bg-black hover:text-white">
              View Details
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
