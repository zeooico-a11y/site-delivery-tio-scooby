export default function Banner() {
  return (
    <section className="relative bg-gradient-to-r from-[var(--primary)] to-blue-800 text-white py-20 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Sabor irresistível, entrega rápida!
            </h2>
            <p className="text-xl mb-8">
              Lanches artesanais e pizzas caseiras feitos com qualidade para você.
            </p>
            <button className="bg-[var(--accent)] hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors">
              Peça Agora
            </button>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              alt="Lanches e pizzas caseiras"
              className="w-full h-64 md:h-80 object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}