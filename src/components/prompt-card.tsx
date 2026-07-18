"use client"

import { motion } from "framer-motion"
import { Copy, Heart, Download, Star } from "lucide-react"
import Link from "next/link"

export interface PromptCardProps {
  id: string
  title: string
  description: string
  category: string
  model: string
  author: string
  likes: number
  downloads: number
  rating: number
  imageUrl?: string
}

export function PromptCard({
  id,
  title,
  description,
  category,
  model,
  author,
  likes,
  downloads,
  rating,
  imageUrl = "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop",
}: PromptCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col rounded-2xl glass-card overflow-hidden hover:border-purple-500/30 hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.15)] transition-all"
    >
      <Link href={`/prompt/${id}`} className="block aspect-[4/3] overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 z-20 flex gap-2">
          <span className="px-2 py-1 rounded-md bg-black/60 backdrop-blur-md text-xs font-medium text-white border border-white/10">
            {model}
          </span>
          <span className="px-2 py-1 rounded-md bg-purple-500/60 backdrop-blur-md text-xs font-medium text-white border border-purple-500/20">
            {category}
          </span>
        </div>
        <button className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/40 backdrop-blur-md text-gray-300 hover:text-pink-400 hover:bg-black/60 transition-colors">
          <Heart className="w-4 h-4" />
        </button>
      </Link>

      <div className="p-5 flex flex-col flex-grow">
        <Link href={`/prompt/${id}`} className="group-hover:text-purple-400 transition-colors">
          <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">{title}</h3>
        </Link>
        <p className="text-sm text-gray-400 line-clamp-2 mb-4 flex-grow">
          {description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500" />
            <span className="text-xs text-gray-400 font-medium">{author}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-500" />
              {rating.toFixed(1)}
            </span>
            <span className="flex items-center gap-1">
              <Heart className="w-3 h-3" />
              {likes}
            </span>
            <span className="flex items-center gap-1">
              <Download className="w-3 h-3" />
              {downloads}
            </span>
          </div>
        </div>

        <button className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all p-2 rounded-lg bg-white text-black hover:bg-gray-200 z-20">
          <Copy className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  )
}
