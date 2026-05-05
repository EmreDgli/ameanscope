export interface BlogPost {
  id: string
  slug: string
  title: { tr: string; en: string }
  excerpt: { tr: string; en: string }
  content: { tr: string; en: string }
  category: { tr: string; en: string }
  author: string
  date: string
  readTime: { tr: string; en: string }
  gradient: string
  featured?: boolean
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'modern-web-uygulamalari-ile-isletmenizi-dijitallestirin',
    title: {
      tr: 'Modern Web Uygulamaları ile İşletmenizi Dijitalleştirin',
      en: 'Digitize Your Business with Modern Web Applications',
    },
    excerpt: {
      tr: 'Next.js, React ve modern teknolojiler ile işletmenizin dijital dönüşümünü nasıl gerçekleştirebilirsiniz? Bu yazıda adım adım anlatıyoruz.',
      en: 'How can you achieve digital transformation of your business with Next.js, React and modern technologies? We explain step by step in this article.',
    },
    content: {
      tr: `
# Modern Web Uygulamaları ile İşletmenizi Dijitalleştirin

Dijital dönüşüm, günümüz iş dünyasının en önemli kavramlarından biri haline geldi. İşletmeler, rekabet avantajı elde etmek ve müşteri deneyimini iyileştirmek için web teknolojilerine yatırım yapmak zorunda kalıyor.

## Neden Modern Web Teknolojileri?

Modern web frameworkleri olan Next.js ve React, işletmelere birçok avantaj sağlıyor:

- **Hızlı Performans**: Server-side rendering ile anında yüklenen sayfalar
- **SEO Dostu**: Arama motorlarında üst sıralarda yer alma
- **Mobil Uyumluluk**: Her cihazda mükemmel görünüm
- **Ölçeklenebilirlik**: İşletmeniz büyüdükçe uygulamanız da büyür

## Dijital Dönüşüm Adımları

1. **Mevcut Durumu Analiz Edin**: İş süreçlerinizi ve müşteri yolculuğunuzu inceleyin
2. **Hedef Belirleyin**: Ne başarmak istediğinizi net olarak tanımlayın
3. **Teknoloji Seçin**: İhtiyaçlarınıza uygun teknoloji stack'i belirleyin
4. **Geliştirin ve Test Edin**: MVP ile başlayıp iteratif olarak geliştirin
5. **Lansman ve Optimizasyon**: Sürekli iyileştirme döngüsüne girin

## Sonuç

Dijital dönüşüm bir yolculuktur, bir hedef değil. AMEAN Space olarak bu yolculuğunuzda yanınızdayız.
      `,
      en: `
# Digitize Your Business with Modern Web Applications

Digital transformation has become one of the most important concepts in today's business world. Businesses have to invest in web technologies to gain competitive advantage and improve customer experience.

## Why Modern Web Technologies?

Modern web frameworks like Next.js and React provide many advantages for businesses:

- **Fast Performance**: Instantly loading pages with server-side rendering
- **SEO Friendly**: Ranking high in search engines
- **Mobile Compatibility**: Perfect view on every device
- **Scalability**: Your application grows as your business grows

## Digital Transformation Steps

1. **Analyze Current State**: Examine your business processes and customer journey
2. **Set Goals**: Clearly define what you want to achieve
3. **Choose Technology**: Determine the technology stack that suits your needs
4. **Develop and Test**: Start with MVP and develop iteratively
5. **Launch and Optimize**: Enter the continuous improvement cycle

## Conclusion

Digital transformation is a journey, not a destination. As AMEAN Space, we are with you on this journey.
      `,
    },
    category: { tr: 'Web Geliştirme', en: 'Web Development' },
    author: 'AMEAN Space',
    date: '2024-02-20',
    readTime: { tr: '5 dk okuma', en: '5 min read' },
    gradient: 'from-blue-600 to-blue-800',
    featured: true,
  },
  {
    id: '2',
    slug: 'google-ads-ile-hedef-kitlenize-ulasin',
    title: {
      tr: 'Google Ads ile Hedef Kitlenize Ulaşın',
      en: 'Reach Your Target Audience with Google Ads',
    },
    excerpt: {
      tr: 'Google Ads kampanyalarınızı optimize etmenin yolları, etkili anahtar kelime stratejileri ve bütçe yönetimi hakkında bilmeniz gerekenler.',
      en: 'What you need to know about optimizing your Google Ads campaigns, effective keyword strategies and budget management.',
    },
    content: {
      tr: `
# Google Ads ile Hedef Kitlenize Ulaşın

Google Ads, doğru kullanıldığında işletmenizi hızla büyütebilecek güçlü bir araçtır. Ancak etkili kampanyalar oluşturmak uzmanlık gerektirir.

## Etkili Kampanya Stratejileri

### 1. Anahtar Kelime Araştırması
Doğru anahtar kelimeler, kampanyanızın temelini oluşturur. Hem arama hacmi hem de rekabet seviyesini göz önünde bulundurun.

### 2. Reklam Metni Optimizasyonu
Dikkat çekici başlıklar ve güçlü call-to-action'lar kullanın. A/B testleri ile sürekli iyileştirin.

### 3. Landing Page Kalitesi
Kullanıcıları karşılayan sayfa, reklam vaadinizi yerine getirmeli. Hızlı, mobil uyumlu ve dönüşüm odaklı olmalı.

## Sonuç

Google Ads'de başarı, sürekli optimizasyon ve veri odaklı karar almayı gerektirir.
      `,
      en: `
# Reach Your Target Audience with Google Ads

Google Ads is a powerful tool that can quickly grow your business when used correctly. However, creating effective campaigns requires expertise.

## Effective Campaign Strategies

### 1. Keyword Research
The right keywords form the foundation of your campaign. Consider both search volume and competition level.

### 2. Ad Copy Optimization
Use eye-catching headlines and strong call-to-actions. Continuously improve with A/B tests.

### 3. Landing Page Quality
The page that greets users should fulfill your ad promise. It should be fast, mobile-friendly and conversion-focused.

## Conclusion

Success in Google Ads requires continuous optimization and data-driven decision making.
      `,
    },
    category: { tr: 'Dijital Pazarlama', en: 'Digital Marketing' },
    author: 'AMEAN Space',
    date: '2024-02-18',
    readTime: { tr: '4 dk okuma', en: '4 min read' },
    gradient: 'from-green-600 to-green-800',
  },
  {
    id: '3',
    slug: 'meta-ads-ile-sosyal-medya-pazarlamasi',
    title: {
      tr: 'Meta Ads ile Sosyal Medya Pazarlaması',
      en: 'Social Media Marketing with Meta Ads',
    },
    excerpt: {
      tr: 'Facebook ve Instagram reklamlarıyla hedef kitlenize ulaşmanın en etkili yolları. Retargeting, lookalike hedefleme ve daha fazlası.',
      en: 'The most effective ways to reach your target audience with Facebook and Instagram ads. Retargeting, lookalike targeting and more.',
    },
    content: {
      tr: `
# Meta Ads ile Sosyal Medya Pazarlaması

Sosyal medya reklamcılığı, modern pazarlamanın vazgeçilmez bir parçası haline geldi. Meta Ads (Facebook ve Instagram), milyarlarca kullanıcıya ulaşmanızı sağlar.

## Hedefleme Seçenekleri

### Demografik Hedefleme
Yaş, cinsiyet, konum ve ilgi alanlarına göre hedefleme yapın.

### Retargeting
Web sitenizi ziyaret eden kullanıcılara tekrar ulaşın.

### Lookalike Audiences
Mevcut müşterilerinize benzeyen yeni kullanıcıları bulun.

## Sonuç

Meta Ads, doğru stratejiyle yüksek ROI sağlayabilir.
      `,
      en: `
# Social Media Marketing with Meta Ads

Social media advertising has become an indispensable part of modern marketing. Meta Ads (Facebook and Instagram) allows you to reach billions of users.

## Targeting Options

### Demographic Targeting
Target by age, gender, location and interests.

### Retargeting
Reach users who have visited your website again.

### Lookalike Audiences
Find new users who are similar to your existing customers.

## Conclusion

Meta Ads can provide high ROI with the right strategy.
      `,
    },
    category: { tr: 'Sosyal Medya', en: 'Social Media' },
    author: 'AMEAN Space',
    date: '2024-02-15',
    readTime: { tr: '3 dk okuma', en: '3 min read' },
    gradient: 'from-purple-600 to-purple-800',
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export const categories = [
  { tr: 'Tümü', en: 'All', value: 'all' },
  { tr: 'Web Geliştirme', en: 'Web Development', value: 'web' },
  { tr: 'Dijital Pazarlama', en: 'Digital Marketing', value: 'marketing' },
  { tr: 'Sosyal Medya', en: 'Social Media', value: 'social' },
  { tr: 'AI & Otomasyon', en: 'AI & Automation', value: 'ai' },
]
