'use client'

import { useState } from 'react'
import { menuItems, MenuItem, getItemsByCategory } from '../data/menu'

interface MenuSectionProps {
  activeCategory: string
  onAddToCart: (item: MenuItem, size?: string) => void
}

export default function MenuSection({ activeCategory, onAddToCart }: MenuSectionProps) {
  const [pizzaSize, setPizzaSize] = useState('media')

  const filteredItems = activeCategory === 'pizzas'
    ? menuItems.filter(item => item.category === 'pizzas')
    : getItemsByCategory(activeCategory)

  const getPrice = (item: MenuItem) => {
    if (item.sizes) {
      return item.sizes[pizzaSize]
    }
    return item.price
  }

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-8 capitalize">
          {activeCategory === 'lanches' ? 'Cardápio' : activeCategory.replace('hotdogs', 'Hot Dogs').replace('combos', 'Combos Especiais')}
        </h2>

        {activeCategory === 'pizzas' && (
          <div className="flex justify-center mb-8">
            <div className="flex space-x-4">
              {['mini', 'media', 'grande'].map((size) => (
                <button
                  key={size}
                  onClick={() => setPizzaSize(size)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    pizzaSize === size
                      ? 'bg-[var(--primary)] text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {size.charAt(0).toUpperCase() + size.slice(1)} - R$ {size === 'mini' ? '30' : size === 'media' ? '50' : '60'},00
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
                {item.ingredients && (
                  <p className="text-sm text-gray-600 mb-2">
                    {item.ingredients.join(', ')}
                  </p>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-[var(--primary)]">
                    R$ {getPrice(item).toFixed(2)}
                  </span>
                  <button
                    onClick={() => onAddToCart(item, item.sizes ? pizzaSize : undefined)}
                    className="bg-[var(--primary)] hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors animate-pulse hover:animate-none"
                  >
                    + Adicionar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}