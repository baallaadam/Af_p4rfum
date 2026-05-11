'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: 'Yassine M.',
    rating: 5,
    comment: 'The Royal Aventus Spirit is absolutely incredible! Lasts all day and I receive compliments everywhere I go. The quality rivals expensive designer brands.',
    product: 'Royal Aventus Spirit'
  },
  {
    id: 2,
    name: 'Fatima Z.',
    rating: 5,
    comment: 'Amber Rouge Elixir is my new signature scent. The amber notes are so rich and luxurious. Perfect for special occasions.',
    product: 'Amber Rouge Elixir'
  },
  {
    id: 3,
    name: 'Ahmed K.',
    rating: 5,
    comment: 'I bought the 5-pack bundle and I am amazed by the variety and quality. Each fragrance is unique and long-lasting. Best value!',
    product: '5 Perfumes Bundle'
  },
  {
    id: 4,
    name: 'Salma H.',
    rating: 5,
    comment: 'Libre Rose Sensation is absolutely divine! The blend of lavender and jasmine is so elegant. I have received so many compliments.',
    product: 'Libre Rose Sensation'
  },
  {
    id: 5,
    name: 'Omar B.',
    rating: 5,
    comment: 'Midnight Sauvage Essence is powerful yet refined. Perfect for evening wear. The projection and longevity are exceptional.',
    product: 'Midnight Sauvage Essence'
  },
  {
    id: 6,
    name: 'Nadia L.',
    rating: 5,
    comment: 'The Velvet Good Girl smells exactly like you would imagine - sweet, sophisticated, and irresistible. Worth every dirham!',
    product: 'Velvet Good Girl'
  }
]

export function ReviewsSection() {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'fill-black text-black' : 'text-gray-300'
        }`}
      />
    ))
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-black text-sm tracking-[0.3em] uppercase mb-2 block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-serif tracking-wide text-black">
            Customer Experiences
          </h2>
          <div className="w-24 h-0.5 bg-black mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-lg p-6 black-border-glow"
            >
              <Quote className="w-8 h-8 text-gray-200 mb-4" />
              
              <div className="flex gap-1 mb-3">{renderStars(review.rating)}</div>
              
              <p className="text-gray-600 mb-4 leading-relaxed italic">
                &ldquo;{review.comment}&rdquo;
              </p>
              
              <div className="border-t border-gray-200 pt-4">
                <p className="text-black font-semibold">{review.name}</p>
                <p className="text-sm text-gray-500">{review.product}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
