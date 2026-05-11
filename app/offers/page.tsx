'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Gift, Sparkles, Crown, Check, X } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { bundles, products, getBundleById, type Bundle, type Product } from '@/lib/products'
import { useCartStore } from '@/lib/cart-store'

function BundleSelector({ bundle, onClose }: { bundle: Bundle; onClose: () => void }) {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([])
  const [showOrderForm, setShowOrderForm] = useState(false)
  const router = useRouter()
  const addBundle = useCartStore((state) => state.addBundle)
  
  const categoryProducts = products.filter(p => p.category === bundle.category)

  const toggleProduct = (product: Product) => {
    if (selectedProducts.find(p => p.id === product.id)) {
      setSelectedProducts(selectedProducts.filter(p => p.id !== product.id))
    } else if (selectedProducts.length < bundle.count) {
      setSelectedProducts([...selectedProducts, product])
    }
  }

  const handleAddToCart = () => {
    if (selectedProducts.length === bundle.count) {
      addBundle(bundle, selectedProducts)
      router.push('/cart')
    }
  }

  const handleBuyNow = () => {
    if (selectedProducts.length === bundle.count) {
      setShowOrderForm(true)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-white z-50 overflow-y-auto"
    >
      <div className="container mx-auto px-4 py-8 min-h-screen">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-serif text-black">
            Select {bundle.count} Fragrances
          </h2>
          <button 
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-black transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Selection Progress */}
        <div className="mb-8 p-4 bg-gray-50 rounded-lg black-border-glow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">
              Selected: {selectedProducts.length} / {bundle.count}
            </span>
            <span className="text-black font-bold">{bundle.price} MAD</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-black"
              animate={{ width: `${(selectedProducts.length / bundle.count) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {categoryProducts.map((product) => {
            const isSelected = selectedProducts.find(p => p.id === product.id)
            const isDisabled = !isSelected && selectedProducts.length >= bundle.count
            
            return (
              <button
                key={product.id}
                onClick={() => toggleProduct(product)}
                disabled={isDisabled}
                className={`relative rounded-lg overflow-hidden transition-all duration-300 ${
                  isSelected 
                    ? 'ring-2 ring-black scale-[0.98]' 
                    : isDisabled 
                    ? 'opacity-50 cursor-not-allowed' 
                    : 'hover:scale-[1.02]'
                }`}
              >
                <div className="relative aspect-square bg-gray-50 p-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain"
                  />
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-6 h-6 bg-black rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                <div className="p-3 bg-white">
                  <h3 className="text-sm font-semibold text-black truncate">{product.name}</h3>
                  <p className="text-xs text-gray-500">{product.subtitle}</p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Selected Products */}
        {selectedProducts.length > 0 && (
          <div className="mb-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-black mb-3">Your Selection:</h3>
            <div className="flex flex-wrap gap-2">
              {selectedProducts.map((product) => (
                <span 
                  key={product.id}
                  className="px-3 py-1 bg-black text-white text-sm rounded-full"
                >
                  {product.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="sticky bottom-4 flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 py-4 border border-gray-300 text-black font-semibold uppercase tracking-wider rounded-sm transition-colors hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleAddToCart}
            disabled={selectedProducts.length !== bundle.count}
            className={`flex-1 py-4 font-semibold uppercase tracking-wider rounded-sm transition-all duration-300 border border-black ${
              selectedProducts.length === bundle.count
                ? 'text-black hover:bg-black hover:text-white'
                : 'text-gray-400 border-gray-300 cursor-not-allowed'
            }`}
          >
            Add to Cart
          </button>
          <button
            onClick={handleBuyNow}
            disabled={selectedProducts.length !== bundle.count}
            className={`flex-1 py-4 font-semibold uppercase tracking-wider rounded-sm transition-all duration-300 ${
              selectedProducts.length === bundle.count
                ? 'black-btn'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Buy Now - {bundle.price} MAD
          </button>
        </div>
      </div>

      {/* Order Form Modal */}
      {showOrderForm && (
        <BundleOrderForm 
          bundle={bundle}
          selectedProducts={selectedProducts}
          onClose={() => setShowOrderForm(false)}
        />
      )}
    </motion.div>
  )
}

function BundleOrderForm({ bundle, selectedProducts, onClose }: {
  bundle: Bundle
  selectedProducts: Product[]
  onClose: () => void
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const productNames = selectedProducts.map(p => p.name).join(', ')
    const message = encodeURIComponent(
      `*New Bundle Order from Af Parfum*\n\n` +
      `*Bundle:* ${bundle.name}\n` +
      `*Selected Fragrances:* ${productNames}\n` +
      `*Total:* ${bundle.price} MAD\n\n` +
      `*Customer Details:*\n` +
      `Name: ${formData.fullName}\n` +
      `Phone: ${formData.phone}\n` +
      `Address: ${formData.address}`
    )
    
    window.open(`https://wa.me/212710618485?text=${message}`, '_blank')
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg p-8 max-w-md w-full shadow-xl"
      >
        <h2 className="text-2xl font-serif text-black mb-6">Complete Your Order</h2>
        
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-black font-semibold">{bundle.name}</p>
          <p className="text-gray-500 text-sm">{selectedProducts.length} fragrances selected</p>
          <p className="text-black font-bold mt-2">Total: {bundle.price} MAD</p>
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

function OffersContent() {
  const searchParams = useSearchParams()
  const [selectedBundle, setSelectedBundle] = useState<Bundle | null>(null)

  const menBundles = bundles.filter(b => b.category === 'men')
  const womenBundles = bundles.filter(b => b.category === 'women')

  useEffect(() => {
    const bundleId = searchParams.get('bundle')
    if (bundleId) {
      const bundle = getBundleById(bundleId)
      if (bundle) {
        setSelectedBundle(bundle)
      }
    }
  }, [searchParams])

  const getIcon = (count: number) => {
    if (count === 6) return <Crown className="w-10 h-10 text-black" />
    if (count === 5) return <Sparkles className="w-10 h-10 text-black" />
    return <Gift className="w-10 h-10 text-black" />
  }

  const BundleCard = ({ bundle, index }: { bundle: Bundle; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <button
        onClick={() => setSelectedBundle(bundle)}
        className="w-full text-left"
      >
        <div className="relative bg-white rounded-lg p-8 black-border-glow transition-all duration-500 hover:scale-[1.02] h-full">
          {/* Badge */}
          {bundle.badge && (
            <div className="absolute top-4 right-4 px-4 py-1 bg-black text-white text-xs font-bold uppercase rounded-sm">
              {bundle.badge === 'best-deal' ? 'Best Deal' : 'Luxury'}
            </div>
          )}

          <div className="text-center">
            {/* Icon */}
            <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100">
              {getIcon(bundle.count)}
            </div>

            {/* Name */}
            <h3 className="text-2xl font-serif text-black mb-2 tracking-wide">
              {bundle.name}
            </h3>

            {/* Description */}
            <p className="text-gray-500 mb-6">
              {bundle.description}
            </p>

            {/* Price */}
            <div className="mb-4">
              <span className="text-4xl font-bold text-black">{bundle.price} MAD</span>
              <span className="text-lg text-gray-400 line-through ml-3">{bundle.originalPrice} MAD</span>
            </div>

            {/* Savings */}
            <div className="text-black font-semibold mb-6">
              Save {bundle.originalPrice - bundle.price} MAD
            </div>

            {/* Button */}
            <div className="w-full py-4 black-btn text-sm uppercase tracking-wider font-semibold rounded-sm text-center">
              Select Fragrances
            </div>
          </div>
        </div>
      </button>
    </motion.div>
  )

  return (
    <>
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
            Exclusive Deals
          </span>
          <h1 className="text-5xl md:text-6xl font-serif tracking-wide text-black">
            Offers & Bundles
          </h1>
          <div className="w-24 h-0.5 bg-black mx-auto mt-4" />
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Create your perfect collection and save with our exclusive bundle offers
          </p>
        </motion.div>

        {/* Men's Bundles */}
        <div className="mb-20">
          <h2 className="text-3xl font-serif text-black text-center mb-10">
            Men&apos;s Bundles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {menBundles.map((bundle, index) => (
              <BundleCard key={bundle.id} bundle={bundle} index={index} />
            ))}
          </div>
        </div>

        {/* Women's Bundles */}
        <div>
          <h2 className="text-3xl font-serif text-black text-center mb-10">
            Women&apos;s Bundles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {womenBundles.map((bundle, index) => (
              <BundleCard key={bundle.id} bundle={bundle} index={index} />
            ))}
          </div>
        </div>
      </div>

      {/* Bundle Selector Modal */}
      <AnimatePresence>
        {selectedBundle && (
          <BundleSelector 
            bundle={selectedBundle} 
            onClose={() => setSelectedBundle(null)} 
          />
        )}
      </AnimatePresence>
    </>
  )
}

export default function OffersPage() {
  return (
    <main className="bg-gray-50 min-h-screen">
      <Navbar />
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-black">Loading...</div>}>
        <OffersContent />
      </Suspense>
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
