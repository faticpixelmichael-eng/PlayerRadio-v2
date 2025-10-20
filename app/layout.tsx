import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import React from 'react'
import Link from 'next/link'

export const metadata = {
  title: 'PlayerHlive',
  description: 'Player moderno de rádio/música online',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-50 transition-colors">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
          <footer className="mt-12 pb-8 text-center text-sm text-neutral-500">
            © {new Date().getFullYear()} PlayerHlive — Desenvolvido com ❤️
          </footer>
        </ThemeProvider>
      </body>
    </html>
  )
}

/* Client header component for theme toggle and responsive layout */
'use client'
import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'

function Header() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const toggleTheme = () => {
    if (!mounted) return
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/60 dark:bg-neutral-900/60 border-b border-neutral-200 dark:border-neutral-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-500 text-white font-bold">
                LT
              </div>
              <div className="hidden sm:block">
                <span className="font-semibold">PlayerHlive</span>
                <div className="text-xs text-neutral-500">Rádio online • ao vivo</div>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <nav className="hidden md:flex items-center gap-2">
              <Link href="#" className="px-3 py-1 rounded-md text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800">Programação</Link>
              <Link href="#" className="px-3 py-1 rounded-md text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800">Playlists</Link>
              <Link href="#" className="px-3 py-1 rounded-md text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800">Contatos</Link>
            </nav>

            <button
              aria-label="Alternar modo claro/escuro"
              onClick={toggleTheme}
              className="p-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800"\>
              {mounted ? (
                resolvedTheme === 'dark' ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M17.293 13.293A8 8 0 116.707 2.707a8.001 8.001 0 0010.586 10.586z" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zM4.22 5.47a1 1 0 011.415 0l.7.7a1 1 0 11-1.415 1.415l-.7-.7a1 1 0 010-1.415zM2 10a1 1 0 011-1h1a1 1 0 110 2H3a1 1 0 01-1-1zm8 7a1 1 0 011-1v-1a1 1 0 10-2 0v1a1 1 0 011 1zM15.78 5.47a1 1 0 010 1.415l-.7.7A1 1 0 1113.66 6.57l.7-.7a1 1 0 011.415 0z" />
                  </svg>
                )
              ) : (
                <div className="w-5 h-5 bg-neutral-200 rounded" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
