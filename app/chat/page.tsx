"use client"

import { useState } from 'react'
import { useLanguage } from '@/providers/language-provider'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Send, Plus, MessageCircle, Paperclip } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export default function ChatPage() {
  const { lang, text } = useLanguage()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: lang === 'tr'
        ? 'Merhaba! Ben AMEAN Space AI asistanı. Size hizmetlerimiz hakkında yardımcı olabilirim. Nasıl yardımcı olabilirim?'
        : 'Hello! I am AMEAN Space AI assistant. I can help you with information about our services. How can I help you?',
    },
  ])
  const [input, setInput] = useState('')

  const quickPrompts = [
    text('chat_prompt_1'),
    text('chat_prompt_2'),
    text('chat_prompt_3'),
    lang === 'tr' ? 'Hizmetler' : 'Services',
  ]

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: lang === 'tr'
          ? 'Sorunuz için teşekkürler! Size en doğru bilgiyi vermek için ekibimizle iletişime geçmenizi öneririm. İletişim sayfamızdan bize ulaşabilir veya doğrudan WhatsApp üzerinden yazabilirsiniz.'
          : 'Thank you for your question! To give you the most accurate information, I recommend contacting our team. You can reach us from our contact page or write directly via WhatsApp.',
      }
      setMessages((prev) => [...prev, aiResponse])
    }, 1000)
  }

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt)
  }

  return (
    <div className="pt-20 h-screen flex">
      <div className="container mx-auto flex flex-col lg:flex-row gap-4 p-4 h-full">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:flex flex-col w-64 glass-card rounded-xl p-4"
        >
          <Button className="w-full gradient-primary text-white border-0 hover:opacity-90 mb-4">
            <Plus className="mr-2 h-4 w-4" />
            {text('new_chat')}
          </Button>

          <div className="flex-1 overflow-y-auto">
            <h3 className="text-xs font-semibold text-text-muted uppercase mb-2">
              {lang === 'tr' ? 'Geçmiş Sohbetler' : 'Chat History'}
            </h3>
            <div className="space-y-1">
              {[1, 2, 3].map((i) => (
                <button
                  key={i}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm text-text-secondary hover:bg-bg-elevated transition-colors truncate"
                >
                  <MessageCircle className="inline mr-2 h-4 w-4" />
                  {lang === 'tr' ? `Sohbet ${i}` : `Chat ${i}`}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <h3 className="text-xs font-semibold text-text-muted uppercase mb-2">
              {text('suggested_topics')}
            </h3>
            <div className="space-y-1">
              {quickPrompts.slice(0, 3).map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleQuickPrompt(prompt)}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs text-text-muted hover:bg-bg-elevated transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Main chat area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 flex flex-col glass-card rounded-xl overflow-hidden"
        >
          {/* Header */}
          <div className="p-4 border-b border-border flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-text-primary">{text('chat_title')}</h2>
              <div className="flex items-center gap-2 text-xs text-text-muted">
                <span className="w-2 h-2 rounded-full bg-success" />
                {text('chat_online')} • {text('chat_instant')}
              </div>
            </div>
          </div>

          {/* Quick prompts */}
          <div className="p-4 border-b border-border flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => (
              <Badge
                key={prompt}
                variant="secondary"
                className="bg-bg-elevated text-text-secondary hover:bg-primary/20 hover:text-primary cursor-pointer transition-colors"
                onClick={() => handleQuickPrompt(prompt)}
              >
                {prompt}
              </Badge>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}
              >
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="w-4 h-4 text-white"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
                    </svg>
                  </div>
                )}
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'gradient-primary text-white'
                      : 'glass text-text-primary'
                  }`}
                >
                  {message.content}
                </div>
                {message.role === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-bg-elevated flex items-center justify-center flex-shrink-0 text-text-muted">
                    U
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <button className="p-3 rounded-xl glass text-text-muted hover:text-text-primary transition-colors">
                <Paperclip size={20} />
              </button>
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={text('chat_placeholder')}
                className="flex-1 bg-bg-elevated border-border"
              />
              <Button
                onClick={handleSend}
                className="gradient-primary text-white border-0 hover:opacity-90 px-4"
              >
                <Send size={20} />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
