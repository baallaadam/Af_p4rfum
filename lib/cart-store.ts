import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product, Bundle } from './products'

export interface CartItem {
  type: 'product'
  product: Product
  quantity: number
}

export interface BundleCartItem {
  type: 'bundle'
  bundle: Bundle
  selectedProducts: Product[]
  quantity: number
}

type CartEntry = CartItem | BundleCartItem

interface CartStore {
  items: CartEntry[]
  addProduct: (product: Product, quantity?: number) => void
  addBundle: (bundle: Bundle, selectedProducts: Product[]) => void
  removeItem: (index: number) => void
  updateQuantity: (index: number, quantity: number) => void
  clearCart: () => void
  getTotal: () => number
  getItemCount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addProduct: (product: Product, quantity = 1) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) => item.type === 'product' && item.product.id === product.id
          )
          
          if (existingIndex > -1) {
            const newItems = [...state.items]
            const existingItem = newItems[existingIndex] as CartItem
            newItems[existingIndex] = {
              ...existingItem,
              quantity: existingItem.quantity + quantity
            }
            return { items: newItems }
          }
          
          return {
            items: [...state.items, { type: 'product', product, quantity }]
          }
        })
      },
      
      addBundle: (bundle: Bundle, selectedProducts: Product[]) => {
        set((state) => ({
          items: [...state.items, { type: 'bundle', bundle, selectedProducts, quantity: 1 }]
        }))
      },
      
      removeItem: (index: number) => {
        set((state) => ({
          items: state.items.filter((_, i) => i !== index)
        }))
      },
      
      updateQuantity: (index: number, quantity: number) => {
        if (quantity < 1) return
        set((state) => {
          const newItems = [...state.items]
          newItems[index] = { ...newItems[index], quantity }
          return { items: newItems }
        })
      },
      
      clearCart: () => set({ items: [] }),
      
      getTotal: () => {
        const { items } = get()
        return items.reduce((total, item) => {
          if (item.type === 'product') {
            return total + item.product.price * item.quantity
          } else {
            return total + item.bundle.price * item.quantity
          }
        }, 0)
      },
      
      getItemCount: () => {
        const { items } = get()
        return items.reduce((count, item) => count + item.quantity, 0)
      }
    }),
    {
      name: 'af-parfum-cart'
    }
  )
)
