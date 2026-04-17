'use client'

import { motion } from 'framer-motion'

const blogs = [
  {
    title: 'Introduction to Machine Learning',
    excerpt: 'Learn the fundamentals of ML and how to get started with Python',
    date: 'Coming Soon',
    image: '📚'
  },
  {
    title: 'NLP with Python: A Beginner\'s Guide',
    excerpt: 'Explore natural language processing techniques and applications',
    date: 'Coming Soon',
    image: '💬'
  },
  {
    title: 'Deploying ML Models with FastAPI',
    excerpt: 'Step-by-step guide to deploy your machine learning models',
    date: 'Coming Soon',
    image: '🚀'
  }
]

export default function Blog() {
  return (
    <section className="border-t border-white/10 bg-black py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
            Latest <span className="text-zinc-200">Blog Posts</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {blogs.map((blog, idx) => (
              <motion.div
                key={blog.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer overflow-hidden rounded-lg border border-white/10 bg-zinc-900/20 transition-all hover:border-white/20"
              >
                <div className="flex h-32 items-center justify-center bg-white/[0.03] text-4xl transition-transform duration-300 group-hover:scale-110">
                  {blog.image}
                </div>
                <div className="p-5">
                  <p className="mb-2 text-xs font-medium text-zinc-300">{blog.date}</p>
                  <h3 className="text-white font-bold mb-2">{blog.title}</h3>
                  <p className="text-gray-400 text-sm">{blog.excerpt}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
