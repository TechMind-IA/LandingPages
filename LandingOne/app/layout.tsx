import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-space-grotesk'
});

export const metadata: Metadata = {
  title: 'Heat Alliance | Especialistas em Sistemas de Fluido Térmico',
  description: 'Mais de 40 anos de experiência em sistemas de fluido térmico, caldeiras a vapor e linhas de utilidades. Projetos, montagens e consultoria técnica para indústria.',
  keywords: 'fluido térmico, caldeiras, vapor, engenharia industrial, montagem industrial, retrofit, consultoria técnica',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
