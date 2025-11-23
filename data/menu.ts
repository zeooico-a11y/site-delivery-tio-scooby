export interface MenuItem {
  id: string
  name: string
  price: number
  category: string
  description?: string
  image: string
  ingredients?: string[]
  sizes?: { [key: string]: number }
}

export const menuItems: MenuItem[] = [
  // Lanches Simples
  { id: 'lanche-simples', name: 'Lanche Simples', price: 15.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'x-salada', name: 'X-Salada', price: 18.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'x-bacon', name: 'X-Bacon', price: 20.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'x-bacon-salada-egg', name: 'X-Bacon Salada Egg', price: 22.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'super', name: 'Super', price: 25.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'a-moda-casa', name: 'À Moda da Casa', price: 28.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'especial-scooby', name: 'Especial Scooby', price: 30.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },

  // Frango (adicionando à categoria lanches)
  { id: 'lombo-acembalado', name: 'Lombo Acembalado', price: 22.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'alcatra-acebolada', name: 'Alcatra Acebolada', price: 24.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'file-peixe-frito', name: 'File de Peixe Frito', price: 26.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'x-sabora', name: 'X-Sabora', price: 20.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'calabresa-acebolada', name: 'Calabresa Acebolada', price: 23.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },

  // Fritadas
  { id: 'coxa-batata-frita', name: 'Coxa com Batata Frita', price: 18.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'fritas', name: 'Fritas', price: 12.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'porcao-batata-frita', name: 'Porção de Batata Frita', price: 15.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },

  // Promoções
  { id: 'x-saladinha-fritinha', name: 'X-Saladinha + Fritinha', price: 25.00, category: 'combos', image: 'https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'a-moda-2-paes', name: 'À Moda em 2 Pães', price: 35.00, category: 'combos', image: 'https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },

  // Hot Dogs
  { id: 'hot-dog', name: 'Hot Dog', price: 12.00, category: 'hotdogs', image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'hot-dog-prensado', name: 'Hot Dog Prensado', price: 15.00, category: 'hotdogs', image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'x-saladinha-hd', name: 'X-Saladinha', price: 18.00, category: 'hotdogs', image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'misto-quente', name: 'Misto Quente', price: 10.00, category: 'hotdogs', image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'americano', name: 'Americano', price: 14.00, category: 'hotdogs', image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'dogao', name: 'Dogão', price: 20.00, category: 'hotdogs', image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'vegetariano', name: 'Vegetariano', price: 16.00, category: 'hotdogs', image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'prensado-carne', name: 'Prensado de Carne', price: 18.00, category: 'hotdogs', image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },

  // Lanches de Alcatra
  { id: 'alcatra-salada', name: 'Alcatra Salada', price: 26.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'alcatra-bacon', name: 'Alcatra Bacon', price: 28.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'alcatra-bacon-salada-egg', name: 'Alcatra Bacon Salada Egg', price: 30.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'a-moda-alcatra', name: 'À Moda de Alcatra', price: 32.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 'especial-scooby-alcatra', name: 'Especial Scooby de Alcatra', price: 35.00, category: 'lanches', image: 'https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },

  // Pizzas
  { id: 'calabresa', name: 'Calabresa', category: 'pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', ingredients: ['Calabresa', 'Cebola', 'Mussarela'], sizes: { mini: 30.00, media: 50.00, grande: 60.00 } },
  { id: 'frango-catupiry', name: 'Frango com Catupiry', category: 'pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', ingredients: ['Frango', 'Catupiry', 'Mussarela'], sizes: { mini: 30.00, media: 50.00, grande: 60.00 } },
  { id: 'presunto-mussarela', name: 'Presunto e Mussarela', category: 'pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', ingredients: ['Presunto', 'Mussarela'], sizes: { mini: 30.00, media: 50.00, grande: 60.00 } },
  { id: 'portuguesa', name: 'Portuguesa', category: 'pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', ingredients: ['Presunto', 'Ovo', 'Cebola', 'Azeitona', 'Mussarela'], sizes: { mini: 30.00, media: 50.00, grande: 60.00 } },
  { id: 'lombinho', name: 'Lombinho', category: 'pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', ingredients: ['Lombinho', 'Mussarela'], sizes: { mini: 30.00, media: 50.00, grande: 60.00 } },
  { id: 'peperoni', name: 'Peperoni', category: 'pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', ingredients: ['Peperoni', 'Mussarela'], sizes: { mini: 30.00, media: 50.00, grande: 60.00 } },
  { id: 'palmito', name: 'Palmito', category: 'pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', ingredients: ['Palmito', 'Mussarela'], sizes: { mini: 30.00, media: 50.00, grande: 60.00 } },
  { id: 'batata-frita', name: 'Batata Frita', category: 'pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', ingredients: ['Batata Frita', 'Mussarela'], sizes: { mini: 30.00, media: 50.00, grande: 60.00 } },
  { id: 'carbonara', name: 'Carbonara', category: 'pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', ingredients: ['Bacon', 'Creme', 'Mussarela'], sizes: { mini: 30.00, media: 50.00, grande: 60.00 } },
  { id: 'brocolis-bacon', name: 'Brócolis com Bacon', category: 'pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', ingredients: ['Brócolis', 'Bacon', 'Mussarela'], sizes: { mini: 30.00, media: 50.00, grande: 60.00 } },
  { id: 'caseira', name: 'Caseira', category: 'pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', ingredients: ['Calabresa', 'Presunto', 'Ovo', 'Cebola', 'Azeitona', 'Mussarela'], sizes: { mini: 30.00, media: 50.00, grande: 60.00 } },
  { id: 'scooby', name: 'Scooby', category: 'pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', ingredients: ['Frango', 'Calabresa', 'Bacon', 'Mussarela'], sizes: { mini: 30.00, media: 50.00, grande: 60.00 } },
]

export const getItemsByCategory = (category: string) => {
  return menuItems.filter(item => item.category === category)
}