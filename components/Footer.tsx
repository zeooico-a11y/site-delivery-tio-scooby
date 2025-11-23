import { Instagram, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[var(--primary)] text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contato */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <p className="mb-2">Endereço: Rua Exemplo, 123 - Centro</p>
            <p className="mb-2">Telefone: (35) 99957-9529</p>
            <p>Horário: Seg-Dom, 18h às 23h</p>
          </div>

          {/* Redes Sociais */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Redes Sociais</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-[var(--accent)] transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="hover:text-[var(--accent)] transition-colors">
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* WhatsApp */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Delivery</h3>
            <a
              href="https://wa.me/553599597529"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-[var(--accent)] hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Pedir no WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-blue-700 mt-8 pt-8 text-center">
          <p className="text-sm">Tio Scooby – Sabor artesanal na sua casa!</p>
        </div>
      </div>
    </footer>
  )
}