"use client"

import { useState } from 'react'
import { useLanguage } from '@/providers/language-provider'
import { blogPosts, categories } from '@/lib/blog-data'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { ArrowRight, Calendar, Clock, Mail } from 'lucide-react'

export default function BlogPage() {
  const { lang, text } = useLanguage()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [email, setEmail] = useState('')

  const featuredPost = blogPosts.find((p) => p.featured)
  const regularPosts = blogPosts.filter((p) => !p.featured)

  return (
    <div className="pt-28 pb-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            {text('blog_title')}
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            {text('blog_subtitle')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Featured post */}
            {featuredPost && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mb-8"
              >
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="block premium-card spotlight-card tilt-card rounded-2xl overflow-hidden group hover:glow-border hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`h-64 bg-gradient-to-br ${featuredPost.gradient} relative`}>
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
                        {text('featured')}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <Badge variant="secondary" className="bg-bg-elevated/80 text-text-secondary">
                        {featuredPost.category[lang]}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                      {featuredPost.title[lang]}
                    </h2>
                    <p className="text-text-secondary mb-4">{featuredPost.excerpt[lang]}</p>
                    <div className="flex items-center gap-4 text-sm text-text-muted mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {new Date(featuredPost.date).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US')}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        {featuredPost.readTime[lang]}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-2 text-primary font-medium">
                      {text('read_more')}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )}

            {/* Regular posts grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {regularPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block premium-card spotlight-card tilt-card rounded-xl overflow-hidden group hover:glow-border hover:-translate-y-1 transition-all duration-300 h-full"
                  >
                    <div className={`h-40 bg-gradient-to-br ${post.gradient} relative`}>
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="absolute bottom-3 left-3">
                        <Badge variant="secondary" className="bg-bg-elevated/80 text-text-secondary text-xs">
                          {post.category[lang]}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title[lang]}
                      </h3>
                      <p className="text-text-secondary text-sm mb-3 line-clamp-2">
                        {post.excerpt[lang]}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-text-muted">
                        <span>{new Date(post.date).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US')}</span>
                        <span>•</span>
                        <span>{post.readTime[lang]}</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Categories */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="premium-card spotlight-card tilt-card rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                {text('categories')}
              </h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                      selectedCategory === cat.value
                        ? 'bg-primary/20 text-primary'
                        : 'text-text-secondary hover:bg-bg-elevated'
                    }`}
                  >
                    {cat[lang]}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Recent posts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="premium-card spotlight-card tilt-card rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                {text('recent_posts')}
              </h3>
              <div className="space-y-4">
                {blogPosts.slice(0, 3).map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="block group"
                  >
                    <h4 className="text-sm font-medium text-text-secondary group-hover:text-primary transition-colors line-clamp-2 mb-1">
                      {post.title[lang]}
                    </h4>
                    <span className="text-xs text-text-muted">
                      {new Date(post.date).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US')}
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="premium-card spotlight-card tilt-card rounded-xl p-6 glow-border"
            >
              <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center mb-4">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {text('newsletter_title')}
              </h3>
              <p className="text-sm text-text-muted mb-4">
                {text('newsletter_subtitle')}
              </p>
              <div className="space-y-2">
                <Input
                  type="email"
                  placeholder="E-posta"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-bg-elevated border-border"
                />
                <Button className="w-full gradient-primary text-white border-0 hover:opacity-90 hover:scale-[1.02] transition-transform">
                  {text('subscribe')}
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
