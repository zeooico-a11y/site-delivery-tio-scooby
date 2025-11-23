'use client'

import { useState } from 'react'
import { ShoppingCart, Flame } from 'lucide-react'

interface HeaderProps {
  cartCount: number
  onCartClick: () => void
  activeCategory: string
  onCategoryChange: (category: string) => void
}

const categories = [
  { id: 'lanches', label: 'Lanches' },
  { id: 'hotdogs', label: 'Hot Dogs' },
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'combos', label: 'Combos Especiais' },
]

export default function Header({ cartCount, onCartClick, activeCategory, onCategoryChange }: HeaderProps) {
  return (
    <header className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-black">Tio Scooby</h1>
          </div>

          {/* Navegação */}
          <nav className="hidden md:flex space-x-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-[var(--primary)] text-white'
                    : 'text-gray-700 hover:text-[var(--primary)]'
                }`}
              >
                {cat.id === 'combos' && <Flame className="inline w-4 h-4 mr-1 text-[var(--accent)]" />}
                {cat.label}
              </button>
            ))}
          </nav>

          {/* Carrinho */}
          <button
            onClick={onCartClick}
            className="relative p-2 text-gray-700 hover:text-[var(--primary)]"
          >
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[var(--accent)] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Navegação mobile */}
        <div className="md:hidden pb-4">
          <div className="flex space-x-2 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-[var(--primary)] text-white'
                    : 'text-gray-700 hover:text-[var(--primary)]'
                }`}
              >
                {cat.id === 'combos' && <Flame className="inline w-4 h-4 mr-1 text-[var(--accent)]" />}
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}