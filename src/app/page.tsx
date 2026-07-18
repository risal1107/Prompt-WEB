import { HeroSection } from "@/components/hero-section"
import { PromptCard } from "@/components/prompt-card"
import { Sparkles, Image as ImageIcon, MessageSquare, Code2, PenTool, Layout, Video, LineChart } from "lucide-react"

// Mock Data for the Landing Page
const FEATURED_PROMPTS = [
  {
    id: "1",
    title: "Cinematic Sci-Fi Cityscape",
    description: "Generates a highly detailed, photorealistic cyberpunk city with neon lights and flying cars.",
    category: "Image Generation",
    model: "Midjourney v6",
    author: "neon_dreamer",
    likes: 1245,
    downloads: 3400,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "2",
    title: "Expert React Component Generator",
    description: "A prompt for ChatGPT to generate production-ready React components with TypeScript and Tailwind CSS.",
    category: "Coding",
    model: "GPT-4o",
    author: "code_wizard",
    likes: 890,
    downloads: 2100,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "3",
    title: "High-Converting Sales Copy",
    description: "Creates persuasive landing page copy following the AIDA framework, tailored for SaaS products.",
    category: "Marketing",
    model: "Claude 3.5 Sonnet",
    author: "copy_ninja",
    likes: 670,
    downloads: 1800,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "4",
    title: "Minimalist Logo Design",
    description: "Prompt for Flux to generate clean, modern vector logos for tech startups.",
    category: "Design",
    model: "Flux.1",
    author: "minimal_max",
    likes: 534,
    downloads: 1200,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop"
  }
]

const CATEGORIES = [
  { name: "Image Generation", icon: ImageIcon },
  { name: "ChatGPT", icon: MessageSquare },
  { name: "Coding", icon: Code2 },
  { name: "Marketing", icon: LineChart },
  { name: "Design", icon: PenTool },
  { name: "SEO", icon: Layout },
  { name: "Video", icon: Video },
]

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* Featured Prompts Section */}
      <section className="py-20 bg-black/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold flex items-center gap-2">
                <Sparkles className="text-purple-500 w-6 h-6" />
                Featured Prompts
              </h2>
              <p className="text-gray-400 mt-2">Discover the most popular and highly-rated AI prompts this week.</p>
            </div>
            <a href="/prompts" className="text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors">
              View All &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_PROMPTS.map(prompt => (
              <PromptCard key={prompt.id} {...prompt} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Popular Categories</h2>
          <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
            Find the perfect prompt for your specific use case. Browse our extensive collection of categories.
          </p>

          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {CATEGORIES.map((cat, idx) => (
              <a 
                key={idx} 
                href={`/category/${cat.name.toLowerCase().replace(" ", "-")}`}
                className="flex items-center gap-2 px-6 py-4 glass-card hover:bg-white/10 transition-colors rounded-2xl group"
              >
                <cat.icon className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors" />
                <span className="font-medium text-gray-200 group-hover:text-white transition-colors">{cat.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
