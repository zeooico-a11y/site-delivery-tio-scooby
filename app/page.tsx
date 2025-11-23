'use client'

import { useState } from 'react'
import Header from '../components/Header'
import Banner from '../components/Banner'
import MenuSection from '../components/MenuSection'
import CartModal from '../components/CartModal'
import Footer from '../components/Footer'
import { MenuItem } from '../data/menu'

interface CartItem extends MenuItem {
  quantity: number
  selectedSize?: string
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('lanches')
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const handleAddToCart = (item: MenuItem, size?: string) => {
    const existingItem = cartItems.find(cartItem =>
      cartItem.id === item.id && cartItem.selectedSize === size
    )

    if (existingItem) {
      setCartItems(cartItems.map(cartItem =>
        cartItem.id === item.id && cartItem.selectedSize === size
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ))
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1, selectedSize: size }])
    }
  }

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems(cartItems.filter(item => item.id !== id))
    } else {
      setCartItems(cartItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      ))
    }
  }

  const handleRemoveItem = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen">
      <Header
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <Banner />

      <MenuSection
        activeCategory={activeCategory}
        onAddToCart={handleAddToCart}
      />

      <Footer />

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  )
}