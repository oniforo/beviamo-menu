import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

import HydrogenContext from '@/context/shopify'

export const metadata = {
  title: 'Beviamo | Cervejas Artesanais',
  description: 'Bem-vindos à nossa loja online de cervejas artesanais! Aqui você encontrará uma ampla variedade de cervejas de alta qualidade, cuidadosamente selecionadas dos melhores produtores artesanais.',
}

export default function RootLayout({ children }) {
  return (
    <html lang='pt_BR'>
      <body className={inter.className}>
        <HydrogenContext>
          {/* <Header /> */}
          {children}
          {/* <Footer/> */}
        </HydrogenContext>
      </body>
    </html>
  )
}
