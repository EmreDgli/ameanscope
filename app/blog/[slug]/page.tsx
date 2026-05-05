"use client"

import { notFound } from 'next/navigation'
import Link from 'next/link'
import { use } from 'react'
import { useLanguage } from '@/providers/language-provider'
import { getBlogPostBySlug, blogPosts } from '@/lib/blog-data'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Calendar, Clock, Share2, Linkedin, Twitter, ArrowRight } from 'lucide-react'

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const resolvedParams = use(params)
  const post = getBlogPostBySlug(resolvedParams.slug)

  if (!post) {
    notFound()
  }

  return <BlogPostContent post={post} />
}

function BlogPostContent({ post }: { post: NonNullable<ReturnType<typeof getBlogPostBySlug>> }) {
  const { lang, text } = useLanguage()

  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 2)

  // Simple markdown-like rendering
  const renderContent = (content: string) => {
    return content
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('# ')) {
          return (
            <h1 key={i} className="text-3xl font-bold text-text-primary mt-8 mb-4">
              {line.slice(2)}
            </h1>
          )
        }
        if (line.startsWith('## ')) {
          return (
            <h2 key={i} className="text-2xl font-bold text-text-primary mt-6 mb-3">
              {line.slice(3)}
            </h2>
          )
        }
        if (line.startsWith('### ')) {
          return (
            <h3 key={i} className="text-xl font-semibold text-text-primary mt-4 mb-2">
              {line.slice(4)}
            </h3>
          )
        }
        if (line.startsWith('- **')) {
          const match = line.match(/- \*\*(.+?)\*\*: (.+)/)
          if (match) {
            return (
              <li key={i} className="text-text-secondary mb-2 ml-4">
                <strong className="text-text-primary">{match[1]}:</strong> {match[2]}
              </li>
            )
          }
        }
        if (line.startsWith('- ')) {
          return (
            <li key={i} className="text-text-secondary mb-2 ml-4">
              {line.slice(2)}
            </li>
          )
        }
        if (line.match(/^\d+\. /)) {
          const match = line.match(/^(\d+)\. \*\*(.+?)\*\*: (.+)/)
          if (match) {
            return (
              <li key={i} className="text-text-secondary mb-2 ml-4 list-decimal">
                <strong className="text-text-primary">{match[2]}:</strong> {match[3]}
              </li>
            )
          }
          return (
            <li key={i} className="text-text-secondary mb-2 ml-4 list-decimal">
              {line.replace(/^\d+\. /, '')}
            </li>
          )
        }
        if (line.trim() === '') {
          return <br key={i} />
        }
        return (
          <p key={i} className="text-text-secondary mb-4">
            {line}
          </p>
        )
      })
  }

  return (
    <div className="pt-28 pb-20 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-text-muted hover:text-text-primary mb-8 transition-colors"
          >
            <ArrowLeft size={16} />
            {lang === 'tr' ? 'Tüm Yazılar' : 'All Posts'}
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Badge variant="secondary" className="bg-bg-elevated text-text-secondary mb-4">
            {post.category[lang]}
          </Badge>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            {post.title[lang]}
          </h1>
          <p className="text-xl text-text-secondary mb-6">{post.excerpt[lang]}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold">
                A
              </div>
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              {new Date(post.date).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
            <div className="flex items-center gap-1">
              <Clock size={14} />
              {post.readTime[lang]}
            </div>
          </div>
        </motion.div>

        {/* Featured image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`aspect-video bg-gradient-to-br ${post.gradient} rounded-2xl mb-12 relative overflow-hidden`}
        >
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>

        {/* Content */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-invert max-w-none mb-12"
        >
          {renderContent(post.content[lang])}
        </motion.article>

        {/* Share */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-4 py-6 border-y border-border mb-12"
        >
          <span className="text-text-muted flex items-center gap-2">
            <Share2 size={16} />
            {lang === 'tr' ? 'Paylaş' : 'Share'}:
          </span>
          <div className="flex gap-2">
            <button className="w-9 h-9 rounded-lg glass flex items-center justify-center text-text-secondary hover:text-primary transition-colors">
              <Twitter size={18} />
            </button>
            <button className="w-9 h-9 rounded-lg glass flex items-center justify-center text-text-secondary hover:text-primary transition-colors">
              <Linkedin size={18} />
            </button>
          </div>
        </motion.div>

        {/* Related posts */}
        {relatedPosts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-text-primary mb-6">
              {lang === 'tr' ? 'İlgili Yazılar' : 'Related Posts'}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className="glass-card rounded-xl p-4 hover:glow-border transition-all group"
                >
                  <Badge variant="secondary" className="bg-bg-elevated text-text-muted text-xs mb-2">
                    {related.category[lang]}
                  </Badge>
                  <h3 className="font-semibold text-text-primary group-hover:text-primary transition-colors line-clamp-2 mb-2">
                    {related.title[lang]}
                  </h3>
                  <span className="text-xs text-text-muted">
                    {new Date(related.date).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US')} • {related.readTime[lang]}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="glass-card rounded-xl p-8 text-center glow-border"
        >
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            {text('cta_title')}
          </h2>
          <p className="text-text-secondary mb-6">{text('cta_subtitle')}</p>
          <Button
            asChild
            size="lg"
            className="gradient-primary text-white border-0 hover:opacity-90"
          >
            <Link href="/contact">
              {text('nav_cta')}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
