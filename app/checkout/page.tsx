'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Truck, Lock, CheckCircle } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { useCartStore } from '@/lib/cart-store'

export default function CheckoutPage() {
  const [mounted, setMounted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const { items, getTotal, clearCart } = useCartStore()

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <main className="bg-white min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 pt-36 pb-16">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-pulse text-gray-400">Loading...</div>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  if (items.length === 0 && !orderComplete) {
    return (
      <main className="bg-white min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 pt-36 pb-16 text-center">
          <h1 className="text-3xl font-serif text-black mb-4">Your cart is empty</h1>
          <Link href="/" className="text-black hover:underline">
            Continue Shopping
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  const total = getTotal()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Build WhatsApp message
    let orderDetails = '*New Order from Af Parfum*\n\n'
    orderDetails += '*Order Details:*\n'
    
    items.forEach((item) => {
      if (item.type === 'product') {
        orderDetails += `- ${item.product.name} x${item.quantity} - ${item.product.price * item.quantity} MAD\n`
      } else {
        orderDetails += `- ${item.bundle.name} x${item.quantity} - ${item.bundle.price * item.quantity} MAD\n`
        orderDetails += `  Selected: ${item.selectedProducts.map(p => p.name).join(', ')}\n`
      }
    })
    
    orderDetails += `\n*Total: ${total} MAD*\n`
    orderDetails += `*Shipping: Free*\n\n`
    orderDetails += `*Customer Details:*\n`
    orderDetails += `Name: ${formData.fullName}\n`
    orderDetails += `Phone: ${formData.phone}\n`
    orderDetails += `City: ${formData.city}\n`
    orderDetails += `Address: ${formData.address}`
    
    const message = encodeURIComponent(orderDetails)
    
    // Open WhatsApp
    window.open(`https://wa.me/212710618485?text=${message}`, '_blank')
    
    // Clear cart and show success
    clearCart()
    setOrderComplete(true)
    setIsSubmitting(false)
  }

  if (orderComplete) {
    return (
      <main className="bg-white min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 pt-36 pb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto text-center py-20"
          >
            <div className="w-20 h-20 bg-black/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-black" />
            </div>
            <h1 className="text-3xl font-serif text-black mb-4">Order Sent!</h1>
            <p className="text-gray-500 mb-8">
              Your order has been sent to our WhatsApp. We&apos;ll contact you shortly to confirm your order.
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-4 black-btn font-semibold uppercase tracking-wider rounded-sm"
            >
              Continue Shopping
            </Link>
          </motion.div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-36 pb-16">
        {/* Back Button */}
        <Link 
          href="/cart"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-black transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </Link>

        <h1 className="text-4xl md:text-5xl font-serif text-black mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Contact & Delivery Information */}
              <div className="bg-gray-50 rounded-lg p-6 black-border-glow">
                <h2 className="text-xl font-serif text-black mb-6">Your Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-sm text-black focus:outline-none focus:border-black transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Phone Number (WhatsApp) *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="+212 600 000 000"
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-sm text-black placeholder-gray-400 focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">City *</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-sm text-black focus:outline-none focus:border-black transition-colors"
                      placeholder="Enter your city"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Delivery Address *</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      rows={3}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-sm text-black focus:outline-none focus:border-black transition-colors resize-none"
                      placeholder="Enter your full address"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-gray-50 rounded-lg p-6 black-border-glow">
                <h2 className="text-xl font-serif text-black mb-6">Payment Method</h2>
                <div className="flex items-center gap-4 p-4 rounded-lg border border-black bg-white">
                  <Truck className="w-6 h-6 text-black" />
                  <div className="flex-1">
                    <p className="text-black font-semibold">Cash on Delivery</p>
                    <p className="text-sm text-gray-500">Pay when you receive your order</p>
                  </div>
                  <div className="w-5 h-5 rounded-full border-2 border-black bg-black">
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 black-border-glow sticky top-36">
                <h2 className="text-xl font-serif text-black mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                  {items.map((item, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="relative w-16 h-16 bg-white rounded-lg overflow-hidden flex-shrink-0">
                        {item.type === 'product' ? (
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            className="object-contain p-1"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-black text-xs font-bold">
                            {item.bundle.count}x
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-black">
                          {item.type === 'product' ? item.product.name : item.bundle.name}
                        </p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm text-black font-semibold">
                        {item.type === 'product' 
                          ? item.product.price * item.quantity 
                          : item.bundle.price * item.quantity} MAD
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 mb-6 border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span>
                    <span>{total} MAD</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Shipping</span>
                    <span className="text-black font-semibold">Free</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between text-black text-lg">
                      <span>Total</span>
                      <span className="font-bold">{total} MAD</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 font-semibold uppercase tracking-wider rounded-sm text-center transition-all duration-300 ${
                    isSubmitting
                      ? 'bg-gray-400 text-white cursor-not-allowed'
                      : 'black-btn'
                  }`}
                >
                  {isSubmitting ? 'Processing...' : 'Place Order'}
                </button>

                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
                  <Lock className="w-4 h-4" />
                  <span>Secure Checkout</span>
                </div>

                <p className="text-xs text-gray-400 text-center mt-4">
                  Your order will be sent to our WhatsApp for confirmation
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
