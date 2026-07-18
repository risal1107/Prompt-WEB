import Link from "next/link"
import { Sparkles, Globe, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/50 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span className="font-bold text-lg text-white">PromptVault</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              The premium marketplace for discovering, sharing, and copying high-quality AI prompts.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-white mb-4">Explore</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/prompts" className="hover:text-purple-400 transition-colors">All Prompts</Link></li>
              <li><Link href="/categories" className="hover:text-purple-400 transition-colors">Categories</Link></li>
              <li><Link href="/trending" className="hover:text-purple-400 transition-colors">Trending</Link></li>
              <li><Link href="/new" className="hover:text-purple-400 transition-colors">Newest</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Models</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/model/chatgpt" className="hover:text-purple-400 transition-colors">ChatGPT</Link></li>
              <li><Link href="/model/claude" className="hover:text-purple-400 transition-colors">Claude</Link></li>
              <li><Link href="/model/midjourney" className="hover:text-purple-400 transition-colors">Midjourney</Link></li>
              <li><Link href="/model/flux" className="hover:text-purple-400 transition-colors">Flux</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-purple-400 transition-colors">About</Link></li>
              <li><Link href="/terms" className="hover:text-purple-400 transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-purple-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/contact" className="hover:text-purple-400 transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} PromptVault. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed with Next.js & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
