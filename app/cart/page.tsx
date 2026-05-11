'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { useCartStore } from '@/lib/cart-store'

export default function CartPage() {
  const [mounted, setMounted] = useState(false)
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore()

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

  const total = getTotal()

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
          Continue Shopping
        </Link>

        <h1 className="text-4xl md:text-5xl font-serif text-black mb-8">Your Cart</h1>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <ShoppingBag className="w-20 h-20 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-serif text-black mb-4">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Discover our luxury fragrances and find your signature scent</p>
            <Link
              href="/#products"
              className="inline-block px-8 py-4 black-btn font-semibold uppercase tracking-wider rounded-sm"
            >
              Shop Now
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 rounded-lg p-4 black-border-glow"
                >
                  {item.type === 'product' ? (
                    // Product Item
                    <div className="flex gap-4">
                      <div className="relative w-24 h-24 bg-white rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-contain p-2"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-serif text-black">{item.product.name}</h3>
                        <p className="text-sm text-gray-500 mb-2">{item.product.subtitle}</p>
                        <p className="text-black font-bold">{item.product.price} MAD</p>
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        <button
                          onClick={() => removeItem(index)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                        <div className="flex items-center border border-gray-300 rounded-sm">
                          <button
                            onClick={() => updateQuantity(index, item.quantity - 1)}
                            className="p-2 text-black hover:bg-gray-200 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center text-black">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(index, item.quantity + 1)}
                            className="p-2 text-black hover:bg-gray-200 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Bundle Item
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-serif text-black">{item.bundle.name}</h3>
                          <p className="text-sm text-gray-500">{item.bundle.count} Perfumes Bundle</p>
                        </div>
                        <button
                          onClick={() => removeItem(index)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-4">
                        {item.selectedProducts.map((product) => (
                          <div key={product.id} className="relative aspect-square bg-white rounded-lg overflow-hidden">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              className="object-contain p-1"
                            />
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-black font-bold">{item.bundle.price} MAD</p>
                        <div className="flex items-center border border-gray-300 rounded-sm">
                          <button
                            onClick={() => updateQuantity(index, item.quantity - 1)}
                            className="p-2 text-black hover:bg-gray-200 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center text-black">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(index, item.quantity + 1)}
                            className="p-2 text-black hover:bg-gray-200 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}

              <button
                onClick={clearCart}
                className="text-sm text-gray-400 hover:text-red-500 transition-colors"
              >
                Clear Cart
              </button>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 black-border-glow sticky top-36">
                <h2 className="text-xl font-serif text-black mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span>
                    <span>{total} MAD</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Shipping</span>
                    <span className="text-black font-semibold">Free</span>
                  </div>
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between text-black text-lg">
                      <span>Total</span>
                      <span className="font-bold">{total} MAD</span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="block w-full py-4 black-btn font-semibold uppercase tracking-wider rounded-sm text-center"
                >
                  Proceed to Checkout
                </Link>

                <div className="mt-6 text-center">
                  <p className="text-xs text-gray-500">
                    Secure Checkout - Fast Delivery - Free Shipping
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
