'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const items = useCartStore((state) => state.items)
  
  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const itemCount = mounted ? items.reduce((count, item) => count + item.quantity, 0) : 0

  const menuItems = [
    { href: '/men', label: 'Men Store' },
    { href: '/women', label: 'Women Store' },
    { href: '/offers', label: 'Offers / Bundles' },
  ]

  return (
    <>
      {/* Free Shipping Banner */}
      <div className="bg-black text-white text-center py-2 text-sm tracking-wider">
        Free Shipping on All Orders
      </div>

      <nav className={`fixed top-8 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-white py-4'
      }`}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Menu Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="p-2 text-black hover:opacity-70 transition-opacity"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <h1 className="text-2xl md:text-3xl font-serif tracking-[0.2em] text-black">
              Af Parfum
            </h1>
          </Link>

          {/* Cart */}
          <Link href="/cart" className="relative p-2 text-black hover:opacity-70 transition-opacity">
            <ShoppingBag className="w-6 h-6" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-black text-white text-xs font-bold rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 left-0 h-full w-80 bg-white border-r border-gray-200 z-50 p-8"
            >
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-xl font-serif tracking-[0.2em] text-black">Menu</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-black hover:opacity-70 transition-opacity"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="space-y-8">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block text-xl font-serif text-black hover:opacity-70 transition-opacity tracking-wide"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="absolute bottom-8 left-8 right-8">
                <div className="border-t border-gray-200 pt-8">
                  <a 
                    href="https://instagram.com/af_p4rfum" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-gray-500 hover:text-black transition-colors"
                  >
                    @af_p4rfum
                  </a>
                  <p className="text-sm text-gray-400 font-light mt-2">
                    Elegance. Identity. Presence.
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
