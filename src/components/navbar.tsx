"use client"

import Link from "next/link"
import { Search, Sparkles } from "lucide-react"

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-tr from-purple-600 to-blue-500 p-1.5 rounded-xl group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            PromptVault
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-6">
          <Link href="/prompts" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Browse Prompts
          </Link>
          <Link href="/categories" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Categories
          </Link>
          <div className="relative group">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-400 transition-colors" />
            <input 
              type="text" 
              placeholder="Search prompts..." 
              className="bg-black/30 border border-white/10 rounded-full pl-9 pr-4 py-1.5 text-sm focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all w-64 text-white placeholder:text-gray-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/submit" className="hidden md:block text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Submit Prompt
          </Link>
          <button className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  )
}
