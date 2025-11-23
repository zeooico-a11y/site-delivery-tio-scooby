import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../src/app/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Tio Scooby - Delivery de Lanches',
  description: 'Sabor irresistível, entrega rápida! Lanches artesanais e pizzas caseiras.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  )
}