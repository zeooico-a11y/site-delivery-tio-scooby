'use client'

import { X, Plus, Minus } from 'lucide-react'
import { MenuItem } from '../data/menu'

interface CartItem extends MenuItem {
  quantity: number
  selectedSize?: string
}

interface CartModalProps {
  isOpen: boolean
  onClose: () => void
  cartItems: CartItem[]
  onUpdateQuantity: (id: string, quantity: number) => void
  onRemoveItem: (id: string) => void
}

export default function CartModal({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }: CartModalProps) {
  if (!isOpen) return null

  const subtotal = cartItems.reduce((sum, item) => sum + (item.selectedSize ? item.sizes![item.selectedSize] : item.price) * item.quantity, 0)

  const handleOrder = () => {
    const message = `Olá! Gostaria de fazer um pedido:\n\n${cartItems.map(item =>
      `${item.quantity}x ${item.name}${item.selectedSize ? ` (${item.selectedSize})` : ''} - R$ ${((item.selectedSize ? item.sizes![item.selectedSize] : item.price) * item.quantity).toFixed(2)}`
    ).join('\n')}\n\nTotal: R$ ${subtotal.toFixed(2)}`

    const whatsappUrl = `https://wa.me/553599597529?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[80vh] overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-lg font-semibold">Seu Carrinho</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 max-h-96 overflow-y-auto">
          {cartItems.length === 0 ? (
            <p className="text-center text-gray-500">Seu carrinho está vazio</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-2 border-b">
                <div className="flex-1">
                  <h4 className="font-medium">{item.name}</h4>
                  {item.selectedSize && (
                    <p className="text-sm text-gray-600">Tamanho: {item.selectedSize}</p>
                  )}
                  <p className="text-sm text-[var(--primary)] font-semibold">
                    R$ {(item.selectedSize ? item.sizes![item.selectedSize] : item.price).toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    className="p-1 text-gray-500 hover:text-gray-700"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="p-1 text-gray-500 hover:text-gray-700"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-1 text-red-500 hover:text-red-700 ml-2"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-4 border-t">
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold">Subtotal:</span>
              <span className="font-bold text-[var(--primary)]">R$ {subtotal.toFixed(2)}</span>
            </div>
            <button
              onClick={handleOrder}
              className="w-full bg-[var(--accent)] hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Finalizar Pedido no WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  )
}