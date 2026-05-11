'use client'

import Link from 'next/link'
import { Instagram, MessageCircle } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-black py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h2 className="text-3xl font-serif tracking-[0.2em] text-white mb-4">
              Af Parfum
            </h2>
            <p className="text-gray-400 mb-6 max-w-md">
              Luxury inspired fragrances crafted with passion. Each bottle represents 
              elegance, identity, and presence.
            </p>
            <p className="text-xs text-gray-600">
              Inspired fragrance. This product is not affiliated with, endorsed by, 
              or associated with any designer brand. Names are used for olfactive 
              inspiration only.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif text-white mb-6 tracking-wide">Quick Links</h3>
            <nav className="space-y-3">
              <Link href="/men" className="block text-gray-400 hover:text-white transition-colors">
                Men Collection
              </Link>
              <Link href="/women" className="block text-gray-400 hover:text-white transition-colors">
                Women Collection
              </Link>
              <Link href="/offers" className="block text-gray-400 hover:text-white transition-colors">
                Offers & Bundles
              </Link>
              <Link href="/cart" className="block text-gray-400 hover:text-white transition-colors">
                Cart
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-serif text-white mb-6 tracking-wide">Contact Us</h3>
            <div className="space-y-3">
              <a 
                href="https://wa.me/212710618485" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Support
              </a>
              <a 
                href="https://instagram.com/af_p4rfum" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
                @af_p4rfum
              </a>
            </div>

            {/* Free Shipping Badge */}
            <div className="mt-8 inline-block px-4 py-2 border border-white/20 rounded-sm">
              <p className="text-white text-sm tracking-wider">Free Shipping</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Af Parfum. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a 
              href="https://instagram.com/af_p4rfum" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a 
              href="https://wa.me/212710618485" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
