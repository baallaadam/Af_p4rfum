'use client'

import { use, useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Star, ShoppingBag, Minus, Plus, Heart } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { getProductById, products } from '@/lib/products'
import { useCartStore } from '@/lib/cart-store'
import { ProductCard } from '@/components/product-card'

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [quantity, setQuantity] = useState(1)
  const [mounted, setMounted] = useState(false)
  const [showOrderForm, setShowOrderForm] = useState(false)
  const addProduct = useCartStore((state) => state.addProduct)
  
  const product = getProductById(id)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!product) {
    return (
      <main className="bg-white min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-serif text-black mb-4">Product Not Found</h1>
          <Link href="/" className="text-black hover:underline">
            Return to Home
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3)

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < Math.floor(rating)
            ? 'fill-black text-black'
            : i < rating
            ? 'fill-black/50 text-black'
            : 'text-gray-300'
        }`}
      />
    ))
  }

  const handleAddToCart = () => {
    addProduct(product, quantity)
    setQuantity(1)
  }

  const handleBuyNow = () => {
    setShowOrderForm(true)
  }

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-36 pb-16">
        {/* Back Button */}
        <Link 
          href="/#products"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-black transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-square bg-gray-50 rounded-lg p-8 black-border-glow">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain"
                priority
              />
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            {/* Badge */}
            {product.badge && (
              <span className="inline-block w-fit px-3 py-1 text-xs font-bold uppercase rounded-sm mb-4 bg-black text-white">
                {product.badge === 'bestseller' ? 'Best Seller' : product.badge}
              </span>
            )}

            <h1 className="text-4xl md:text-5xl font-serif text-black mb-2 tracking-wide">
              {product.name}
            </h1>
            
            <p className="text-xl text-gray-500 mb-4">{product.subtitle}</p>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-1">{renderStars(product.rating)}</div>
              <span className="text-gray-400">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <span className="text-4xl font-bold text-black">{product.price} MAD</span>
            </div>

            {/* Free Shipping */}
            <div className="mb-6 inline-block px-3 py-1 bg-gray-100 text-black text-sm rounded-sm w-fit">
              Free Shipping
            </div>

            {/* Details */}
            <div className="space-y-3 mb-8 pb-8 border-b border-gray-200">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Size</span>
                <span className="text-black">Compact Luxury Bottle - {product.size}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Type</span>
                <span className="text-black">{product.type}</span>
              </div>
            </div>

            {/* Fragrance Notes */}
            <div className="mb-8">
              <h3 className="text-lg font-serif text-black mb-4">Fragrance Notes</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gray-50 rounded-lg p-4 black-border-glow">
                  <h4 className="text-black text-xs uppercase tracking-wider mb-2">Top Notes</h4>
                  <p className="text-gray-600 text-sm">{product.topNotes.join(', ')}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 black-border-glow">
                  <h4 className="text-black text-xs uppercase tracking-wider mb-2">Middle Notes</h4>
                  <p className="text-gray-600 text-sm">{product.middleNotes.join(', ')}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 black-border-glow">
                  <h4 className="text-black text-xs uppercase tracking-wider mb-2">Base Notes</h4>
                  <p className="text-gray-600 text-sm">{product.baseNotes.join(', ')}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="text-lg font-serif text-black mb-3">Description</h3>
              <p className="text-gray-500 leading-relaxed">{product.description}</p>
            </div>

            {/* Quantity & Add to Cart */}
            {mounted && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-gray-500">Quantity</span>
                  <div className="flex items-center border border-gray-300 rounded-sm">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 text-black hover:bg-gray-100 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center text-black">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 text-black hover:bg-gray-100 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 flex items-center justify-center gap-2 py-4 border border-black text-black font-semibold uppercase tracking-wider rounded-sm transition-all duration-300 hover:bg-black hover:text-white"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button className="p-4 border border-gray-300 text-black hover:bg-gray-100 rounded-sm transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>

                <button
                  onClick={handleBuyNow}
                  className="w-full py-4 black-btn font-semibold uppercase tracking-wider rounded-sm text-center"
                >
                  Buy Now
                </button>
              </div>
            )}

            {/* Legal Disclaimer */}
            <p className="mt-6 text-xs text-gray-400 leading-relaxed">
              Inspired fragrance. This product is not affiliated with, endorsed by, or 
              associated with any designer brand. Names are used for olfactive inspiration only.
            </p>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="text-3xl font-serif text-black text-center mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p, index) => (
                <ProductCard key={p.id} product={p} index={index} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Order Form Modal */}
      {showOrderForm && (
        <OrderFormModal 
          product={product} 
          quantity={quantity} 
          onClose={() => setShowOrderForm(false)} 
        />
      )}

      <Footer />
      <WhatsAppButton />
    </main>
  )
}

function OrderFormModal({ product, quantity, onClose }: { 
  product: { name: string; price: number }; 
  quantity: number; 
  onClose: () => void 
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const message = encodeURIComponent(
      `*New Order from Af Parfum*\n\n` +
      `*Product:* ${product.name}\n` +
      `*Quantity:* ${quantity}\n` +
      `*Total:* ${product.price * quantity} MAD\n\n` +
      `*Customer Details:*\n` +
      `Name: ${formData.fullName}\n` +
      `Phone: ${formData.phone}\n` +
      `Address: ${formData.address}`
    )
    
    window.open(`https://wa.me/212710618485?text=${message}`, '_blank')
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-lg p-8 max-w-md w-full shadow-xl"
      >
        <h2 className="text-2xl font-serif text-black mb-6">Complete Your Order</h2>
        
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-black font-semibold">{product.name}</p>
          <p className="text-gray-500">Quantity: {quantity}</p>
          <p className="text-black font-bold mt-2">Total: {product.price * quantity} MAD</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-2">Full Name</label>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-sm text-black focus:outline-none focus:border-black transition-colors"
              placeholder="Enter your full name"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-2">Phone Number</label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-sm text-black focus:outline-none focus:border-black transition-colors"
              placeholder="+212 600 000 000"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-2">Delivery Address</label>
            <textarea
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-sm text-black focus:outline-none focus:border-black transition-colors resize-none"
              rows={3}
              placeholder="Enter your full address"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-gray-300 text-black font-semibold uppercase tracking-wider rounded-sm hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 black-btn font-semibold uppercase tracking-wider rounded-sm"
            >
              Place Order
            </button>
          </div>
        </form>

        <p className="text-xs text-gray-400 text-center mt-4">
          Your order will be sent to our WhatsApp for confirmation
        </p>
      </motion.div>
    </div>
  )
}
