import './globals.css'
import { Analytics } from "@vercel/analytics/react";
import { Inter } from 'next/font/google'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata = {
  title: 'Jay Wood | AI Software Engineer',
  description: 'Jay Wood builds AI products end to end, and measures whether the AI part is right. LLM applications, evaluation, TypeScript and Python.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
