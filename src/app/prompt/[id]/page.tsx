import { CodeBlock } from "@/components/code-block"
import { PromptCard } from "@/components/prompt-card"
import { 
  Bookmark, Share2, Download, Heart, Eye, MessageSquare, 
  ChevronRight, Calendar, User, Tag
} from "lucide-react"

export default function PromptDetailPage({ params }: { params: { id: string } }) {
  // In a real app, fetch prompt data based on params.id
  
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <a href="/" className="hover:text-white transition-colors">Home</a>
        <ChevronRight className="w-4 h-4" />
        <a href="/prompts" className="hover:text-white transition-colors">Prompts</a>
        <ChevronRight className="w-4 h-4" />
        <a href="/category/image-generation" className="hover:text-white transition-colors">Image Generation</a>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-300">Cinematic Sci-Fi Cityscape</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          
          {/* Header */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Cinematic Sci-Fi Cityscape</h1>
            
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500" />
                  <span className="font-medium text-gray-300">@neon_dreamer</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Calendar className="w-4 h-4" />
                  Oct 12, 2026
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
                  <Bookmark className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Prompt Section */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">The Prompt</h2>
            <div className="mb-4">
              <CodeBlock 
                language="prompt"
                code={`/imagine prompt: A highly detailed, photorealistic cyberpunk city at night, raining, neon signs illuminating the wet streets, flying cars in the background, cinematic lighting, 8k resolution, volumetric fog, cyberpunk 2077 style, unreal engine 5 render --ar 16:9 --v 6.0`}
              />
            </div>
            
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-white text-black rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors">
                Copy Prompt
              </button>
              <button className="px-4 py-2 glass rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download TXT
              </button>
            </div>
          </section>

          {/* Generated Results */}
          <section>
            <h2 className="text-2xl font-semibold mb-6">Generated Results</h2>
            
            <div className="space-y-12">
              {/* Example 1 */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-purple-400">Example 1: Default Settings</h3>
                <div className="rounded-2xl overflow-hidden border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=1200&auto=format&fit=crop" alt="Result 1" className="w-full h-auto" />
                </div>
              </div>

              {/* Example 2 */}
              <div className="space-y-4 pt-8 border-t border-white/5">
                <h3 className="text-lg font-medium text-blue-400">Example 2: Daytime Variation</h3>
                <p className="text-sm text-gray-400 mb-4">Modified prompt: Changed "at night, raining" to "at golden hour, sunny"</p>
                <div className="rounded-2xl overflow-hidden border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=1200&auto=format&fit=crop" alt="Result 2" className="w-full h-auto" />
                </div>
              </div>
            </div>
          </section>

          {/* Discussion */}
          <section className="pt-12 border-t border-white/10">
            <h2 className="text-2xl font-semibold mb-6">Discussion</h2>
            <div className="glass-card p-6 rounded-2xl">
              <p className="text-center text-gray-400 py-8">Sign in to leave a comment.</p>
            </div>
          </section>

        </div>

        {/* Sidebar Metadata */}
        <div className="space-y-8">
          <div className="glass-card p-6 rounded-2xl sticky top-24">
            <h3 className="text-lg font-semibold mb-6 border-b border-white/10 pb-4">Metadata</h3>
            
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Model Used</span>
                <span className="font-medium bg-white/10 px-2 py-1 rounded">Midjourney v6</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Category</span>
                <span className="font-medium">Image Generation</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Difficulty</span>
                <span className="font-medium text-green-400">Beginner</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Estimated Cost</span>
                <span className="font-medium">~$0.05 / run</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Version</span>
                <span className="font-medium">1.2</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center text-gray-400">
              <div className="flex items-center gap-1">
                <Heart className="w-4 h-4 text-pink-500" />
                <span>1,245</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                <span>8.4k</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageSquare className="w-4 h-4" />
                <span>32</span>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-sm font-medium text-gray-400 mb-3">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {["Cyberpunk", "Cityscape", "Sci-Fi", "Photorealistic", "Neon"].map(tag => (
                  <span key={tag} className="text-xs bg-white/5 border border-white/10 px-2 py-1 rounded-md flex items-center gap-1 hover:bg-white/10 cursor-pointer transition-colors">
                    <Tag className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Prompts */}
      <section className="mt-24 pt-12 border-t border-white/10">
        <h2 className="text-2xl font-semibold mb-8">Related Prompts</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <PromptCard 
            id="5"
            title="Neon Noir Character Portrait"
            description="Generate stunning cyberpunk character portraits."
            category="Image Generation"
            model="Midjourney v6"
            author="neon_dreamer"
            likes={850}
            downloads={1200}
            rating={4.8}
            imageUrl="https://images.unsplash.com/photo-1531259683007-016a7b628fc3?q=80&w=800&auto=format&fit=crop"
          />
          {/* Add more related cards if needed */}
        </div>
      </section>
    </div>
  )
}
