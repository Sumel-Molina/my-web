"use client"

import Link from "next/link"
import { useState } from "react"

export default function TopNavigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border/50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              MolinaQZQ
            </h1>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-2">
              <Link
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-4 py-2 rounded-lg text-sm font-medium text-card-foreground hover:text-primary-foreground transition-all duration-300 hover:bg-primary/10 backdrop-blur-sm border border-transparent hover:border-primary/20 hover:shadow-md"
              >
                <span className="relative z-10">邮箱</span>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              <Link
                href="https://www.bilibili.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-4 py-2 rounded-lg text-sm font-medium text-card-foreground hover:text-primary-foreground transition-all duration-300 hover:bg-primary/10 backdrop-blur-sm border border-transparent hover:border-primary/20 hover:shadow-md"
              >
                <span className="relative z-10">哔哩哔哩</span>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              <Link
                href="https://www.csdn.net"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-4 py-2 rounded-lg text-sm font-medium text-card-foreground hover:text-primary-foreground transition-all duration-300 hover:bg-primary/10 backdrop-blur-sm border border-transparent hover:border-primary/20 hover:shadow-md"
              >
                <span className="relative z-10">CSDN</span>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </div>
          </div>

          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="relative p-2 rounded-lg text-card-foreground hover:text-primary transition-all duration-300 hover:bg-primary/10 backdrop-blur-sm border border-transparent hover:border-primary/20 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary/50"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">打开主菜单</span>
              <svg
                className={`h-6 w-6 transition-transform duration-300 ${isMobileMenuOpen ? "rotate-90" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-48 opacity-100" : "max-h-0 opacity-0 overflow-hidden"}`}
        >
          <div className="px-2 pt-2 pb-3 space-y-2 bg-card/60 backdrop-blur-md rounded-lg mt-2 border border-border/50 shadow-lg">
            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block px-4 py-3 rounded-lg text-base font-medium text-card-foreground hover:text-primary-foreground transition-all duration-300 hover:bg-primary/10 backdrop-blur-sm border border-transparent hover:border-primary/20 hover:shadow-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="relative z-10">推特 (Twitter)</span>
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
            <Link
              href="https://www.bilibili.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block px-4 py-3 rounded-lg text-base font-medium text-card-foreground hover:text-primary-foreground transition-all duration-300 hover:bg-primary/10 backdrop-blur-sm border border-transparent hover:border-primary/20 hover:shadow-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="relative z-10">哔哩哔哩 (Bilibili)</span>
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
            <Link
              href="https://blog.csdn.net/2401_89553684/article/details/149228650?spm=1001.2014.3001.5501"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block px-4 py-3 rounded-lg text-base font-medium text-card-foreground hover:text-primary-foreground transition-all duration-300 hover:bg-primary/10 backdrop-blur-sm border border-transparent hover:border-primary/20 hover:shadow-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="relative z-10">CSDN</span>
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
