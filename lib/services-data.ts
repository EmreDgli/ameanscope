export interface Service {
  id: string
  slug: string
  category: 'web' | 'marketing' | 'combo'
  badge: string
  badgeColor: string
  name: { tr: string; en: string }
  description: { tr: string; en: string }
  features: { tr: string[]; en: string[] }
  deliveryTime: { tr: string; en: string }
  supportLevel: { tr: string; en: string }
  popular?: boolean
  process: { tr: string[]; en: string[] }
  faq: { question: { tr: string; en: string }; answer: { tr: string; en: string } }[]
}

export const services: Service[] = [
  {
    id: '1',
    slug: 'web-pazarlama-paketi',
    category: 'combo',
    badge: 'Süper Kombo',
    badgeColor: 'from-purple-500 to-pink-500',
    name: { tr: 'Web + Pazarlama Paketi', en: 'Web + Marketing Package' },
    description: {
      tr: 'Profesyonel web uygulaması ve dijital pazarlama hizmetlerini tek pakette sunuyoruz.',
      en: 'We offer professional web application and digital marketing services in one package.',
    },
    features: {
      tr: [
        'Özel tasarım web uygulaması',
        'Responsive mobil uyumlu tasarım',
        'SEO optimizasyonu',
        'Google Ads yönetimi',
        'Meta Ads yönetimi',
        'Aylık performans raporları',
        'Analitik dashboard',
        'A/B test optimizasyonu',
      ],
      en: [
        'Custom design web application',
        'Responsive mobile-friendly design',
        'SEO optimization',
        'Google Ads management',
        'Meta Ads management',
        'Monthly performance reports',
        'Analytics dashboard',
        'A/B test optimization',
      ],
    },
    deliveryTime: { tr: '4-6 hafta', en: '4-6 weeks' },
    supportLevel: { tr: '7/24 Premium Destek', en: '24/7 Premium Support' },
    popular: true,
    process: {
      tr: [
        'Keşif ve strateji toplantısı',
        'Tasarım ve wireframe onayı',
        'Web uygulaması geliştirme',
        'Reklam hesaplarının kurulumu',
        'Test ve lansman',
        'Optimizasyon ve raporlama',
      ],
      en: [
        'Discovery and strategy meeting',
        'Design and wireframe approval',
        'Web application development',
        'Ad accounts setup',
        'Testing and launch',
        'Optimization and reporting',
      ],
    },
    faq: [
      {
        question: { tr: 'Bu paket kimler için uygun?', en: 'Who is this package suitable for?' },
        answer: {
          tr: 'Online varlığını güçlendirmek ve dijital pazarlamaya başlamak isteyen işletmeler için idealdir.',
          en: 'Ideal for businesses looking to strengthen their online presence and start digital marketing.',
        },
      },
    ],
  },
  {
    id: '2',
    slug: 'profesyonel-web-uygulamasi',
    category: 'web',
    badge: 'Popüler',
    badgeColor: 'from-blue-500 to-blue-600',
    name: { tr: 'Profesyonel Web Uygulaması', en: 'Professional Web Application' },
    description: {
      tr: 'İşletmenizin ihtiyaçlarına özel, modern ve ölçeklenebilir web uygulamaları.',
      en: 'Custom, modern and scalable web applications tailored to your business needs.',
    },
    features: {
      tr: [
        'Özel tasarım ve geliştirme',
        'Next.js / React teknolojisi',
        'Admin paneli',
        'Veritabanı entegrasyonu',
        'API geliştirme',
        'SSL sertifikası',
        'Hosting kurulumu',
        '3 ay ücretsiz destek',
      ],
      en: [
        'Custom design and development',
        'Next.js / React technology',
        'Admin panel',
        'Database integration',
        'API development',
        'SSL certificate',
        'Hosting setup',
        '3 months free support',
      ],
    },
    deliveryTime: { tr: '3-4 hafta', en: '3-4 weeks' },
    supportLevel: { tr: 'İş saatleri desteği', en: 'Business hours support' },
    popular: true,
    process: {
      tr: [
        'Gereksinim analizi',
        'UI/UX tasarımı',
        'Frontend geliştirme',
        'Backend geliştirme',
        'Test ve QA',
        'Lansman ve eğitim',
      ],
      en: [
        'Requirements analysis',
        'UI/UX design',
        'Frontend development',
        'Backend development',
        'Testing and QA',
        'Launch and training',
      ],
    },
    faq: [
      {
        question: { tr: 'Hangi teknolojileri kullanıyorsunuz?', en: 'What technologies do you use?' },
        answer: {
          tr: 'Next.js, React, TypeScript, Tailwind CSS ve modern veritabanı çözümleri kullanıyoruz.',
          en: 'We use Next.js, React, TypeScript, Tailwind CSS and modern database solutions.',
        },
      },
    ],
  },
  {
    id: '3',
    slug: 'google-ads-profesyonel',
    category: 'marketing',
    badge: 'Pro',
    badgeColor: 'from-green-500 to-green-600',
    name: { tr: 'Google Ads Profesyonel', en: 'Google Ads Professional' },
    description: {
      tr: 'Hedef kitlenize ulaşın ve satışlarınızı artırın. Profesyonel Google Ads yönetimi.',
      en: 'Reach your target audience and increase your sales. Professional Google Ads management.',
    },
    features: {
      tr: [
        'Kapsamlı anahtar kelime araştırması',
        'Reklam metni optimizasyonu',
        'Landing page önerileri',
        'Dönüşüm takibi',
        'Haftalık raporlar',
        'Rakip analizi',
        'Bütçe optimizasyonu',
        'Remarketing kampanyaları',
      ],
      en: [
        'Comprehensive keyword research',
        'Ad copy optimization',
        'Landing page recommendations',
        'Conversion tracking',
        'Weekly reports',
        'Competitor analysis',
        'Budget optimization',
        'Remarketing campaigns',
      ],
    },
    deliveryTime: { tr: '1 hafta kurulum', en: '1 week setup' },
    supportLevel: { tr: 'Haftalık strateji görüşmeleri', en: 'Weekly strategy calls' },
    process: {
      tr: [
        'Hesap denetimi',
        'Strateji belirleme',
        'Kampanya kurulumu',
        'Lansman',
        'Optimizasyon döngüsü',
        'Ölçeklendirme',
      ],
      en: [
        'Account audit',
        'Strategy planning',
        'Campaign setup',
        'Launch',
        'Optimization cycle',
        'Scaling',
      ],
    },
    faq: [
      {
        question: { tr: 'Minimum bütçe ne kadar olmalı?', en: 'What should be the minimum budget?' },
        answer: {
          tr: 'Sektöre göre değişmekle birlikte, etkili sonuçlar için aylık minimum 5.000 TL reklam bütçesi öneriyoruz.',
          en: 'Although it varies by industry, we recommend a minimum monthly ad budget of $500 for effective results.',
        },
      },
    ],
  },
  {
    id: '4',
    slug: 'kurumsal-web-sistemi',
    category: 'web',
    badge: 'Premium',
    badgeColor: 'from-yellow-500 to-orange-500',
    name: { tr: 'Kurumsal Web Sistemi', en: 'Enterprise Web System' },
    description: {
      tr: 'Büyük ölçekli işletmeler için özel CRM, ERP ve kurumsal web çözümleri.',
      en: 'Custom CRM, ERP and enterprise web solutions for large-scale businesses.',
    },
    features: {
      tr: [
        'Kurumsal CRM sistemi',
        'ERP entegrasyonu',
        'Çoklu kullanıcı yönetimi',
        'Özel raporlama modülü',
        'API entegrasyonları',
        'Güvenlik denetimi',
        'Yedekleme sistemi',
        '12 ay premium destek',
      ],
      en: [
        'Enterprise CRM system',
        'ERP integration',
        'Multi-user management',
        'Custom reporting module',
        'API integrations',
        'Security audit',
        'Backup system',
        '12 months premium support',
      ],
    },
    deliveryTime: { tr: '8-12 hafta', en: '8-12 weeks' },
    supportLevel: { tr: '7/24 Öncelikli Destek', en: '24/7 Priority Support' },
    process: {
      tr: [
        'İş analizi ve keşif',
        'Sistem mimarisi tasarımı',
        'Modüler geliştirme',
        'Entegrasyon testleri',
        'Kullanıcı eğitimi',
        'Kademeli lansman',
      ],
      en: [
        'Business analysis and discovery',
        'System architecture design',
        'Modular development',
        'Integration testing',
        'User training',
        'Phased launch',
      ],
    },
    faq: [
      {
        question: { tr: 'Mevcut sistemlerimizle entegre olabilir mi?', en: 'Can it integrate with our existing systems?' },
        answer: {
          tr: 'Evet, API tabanlı entegrasyonlarla mevcut ERP, muhasebe ve diğer sistemlerinizle entegre edebiliriz.',
          en: 'Yes, we can integrate with your existing ERP, accounting and other systems through API-based integrations.',
        },
      },
    ],
  },
  {
    id: '5',
    slug: 'temel-web-sitesi',
    category: 'web',
    badge: 'Başlangıç',
    badgeColor: 'from-slate-500 to-slate-600',
    name: { tr: 'Temel Web Sitesi', en: 'Basic Website' },
    description: {
      tr: 'Küçük işletmeler ve yeni girişimler için profesyonel web sitesi.',
      en: 'Professional website for small businesses and new startups.',
    },
    features: {
      tr: [
        '5 sayfa tasarım',
        'Mobil uyumlu tasarım',
        'İletişim formu',
        'SEO temel optimizasyon',
        'Google Analytics kurulumu',
        '1 yıl hosting',
        '1 ay ücretsiz destek',
      ],
      en: [
        '5 page design',
        'Mobile-friendly design',
        'Contact form',
        'Basic SEO optimization',
        'Google Analytics setup',
        '1 year hosting',
        '1 month free support',
      ],
    },
    deliveryTime: { tr: '1-2 hafta', en: '1-2 weeks' },
    supportLevel: { tr: 'E-posta desteği', en: 'Email support' },
    process: {
      tr: [
        'İçerik toplama',
        'Tasarım seçimi',
        'Geliştirme',
        'İnceleme ve revizyon',
        'Lansman',
      ],
      en: [
        'Content collection',
        'Design selection',
        'Development',
        'Review and revision',
        'Launch',
      ],
    },
    faq: [
      {
        question: { tr: 'Daha sonra büyütebilir miyim?', en: 'Can I expand it later?' },
        answer: {
          tr: 'Evet, temel web sitenizi daha sonra profesyonel pakete yükseltebilirsiniz.',
          en: 'Yes, you can upgrade your basic website to a professional package later.',
        },
      },
    ],
  },
  {
    id: '6',
    slug: 'google-ads-baslangic',
    category: 'marketing',
    badge: 'Starter',
    badgeColor: 'from-teal-500 to-teal-600',
    name: { tr: 'Google Ads Başlangıç', en: 'Google Ads Starter' },
    description: {
      tr: 'Dijital reklamcılığa ilk adımınız için ideal başlangıç paketi.',
      en: 'Ideal starter package for your first step into digital advertising.',
    },
    features: {
      tr: [
        'Hesap kurulumu',
        'Temel anahtar kelime araştırması',
        '3 reklam grubu',
        'Temel dönüşüm takibi',
        'Aylık raporlar',
        'Bütçe yönetimi',
      ],
      en: [
        'Account setup',
        'Basic keyword research',
        '3 ad groups',
        'Basic conversion tracking',
        'Monthly reports',
        'Budget management',
      ],
    },
    deliveryTime: { tr: '3-5 gün kurulum', en: '3-5 days setup' },
    supportLevel: { tr: 'Aylık strateji görüşmesi', en: 'Monthly strategy call' },
    process: {
      tr: [
        'Hedef belirleme',
        'Hesap kurulumu',
        'Kampanya oluşturma',
        'Lansman',
        'İzleme ve raporlama',
      ],
      en: [
        'Goal setting',
        'Account setup',
        'Campaign creation',
        'Launch',
        'Monitoring and reporting',
      ],
    },
    faq: [
      {
        question: { tr: 'Ne zaman sonuç görmeye başlarım?', en: 'When will I start seeing results?' },
        answer: {
          tr: 'Genellikle ilk 2-4 hafta içinde ilk sonuçları görmeye başlarsınız.',
          en: 'You will usually start seeing initial results within the first 2-4 weeks.',
        },
      },
    ],
  },
  {
    id: '7',
    slug: 'meta-ads-profesyonel',
    category: 'marketing',
    badge: 'Social',
    badgeColor: 'from-indigo-500 to-indigo-600',
    name: { tr: 'Meta Ads Profesyonel', en: 'Meta Ads Professional' },
    description: {
      tr: 'Facebook ve Instagram reklamları ile sosyal medyada hedef kitlenize ulaşın.',
      en: 'Reach your target audience on social media with Facebook and Instagram ads.',
    },
    features: {
      tr: [
        'Facebook & Instagram reklamları',
        'Hedef kitle analizi',
        'Görsel ve video reklam tasarımı',
        'A/B testleri',
        'Retargeting kampanyaları',
        'Lookalike hedefleme',
        'Haftalık raporlar',
        'Pixel kurulumu',
      ],
      en: [
        'Facebook & Instagram ads',
        'Target audience analysis',
        'Visual and video ad design',
        'A/B testing',
        'Retargeting campaigns',
        'Lookalike targeting',
        'Weekly reports',
        'Pixel setup',
      ],
    },
    deliveryTime: { tr: '1 hafta kurulum', en: '1 week setup' },
    supportLevel: { tr: 'Haftalık strateji görüşmeleri', en: 'Weekly strategy calls' },
    process: {
      tr: [
        'Hesap denetimi',
        'Hedef kitle oluşturma',
        'Kreatif geliştirme',
        'Kampanya lansman',
        'Test ve optimizasyon',
        'Ölçeklendirme',
      ],
      en: [
        'Account audit',
        'Audience building',
        'Creative development',
        'Campaign launch',
        'Testing and optimization',
        'Scaling',
      ],
    },
    faq: [
      {
        question: { tr: 'Kendi görsellerimi kullanabilir miyim?', en: 'Can I use my own visuals?' },
        answer: {
          tr: 'Evet, mevcut görsellerinizi kullanabilir veya bizden profesyonel tasarım hizmeti alabilirsiniz.',
          en: 'Yes, you can use your existing visuals or get professional design services from us.',
        },
      },
    ],
  },
  {
    id: '8',
    slug: 'seo-optimizasyon',
    category: 'marketing',
    badge: 'Organic',
    badgeColor: 'from-emerald-500 to-emerald-600',
    name: { tr: 'SEO Optimizasyon', en: 'SEO Optimization' },
    description: {
      tr: 'Organik arama sonuçlarında üst sıralara çıkın ve sürdürülebilir trafik elde edin.',
      en: 'Rank higher in organic search results and get sustainable traffic.',
    },
    features: {
      tr: [
        'Teknik SEO denetimi',
        'Anahtar kelime stratejisi',
        'On-page optimizasyon',
        'İçerik stratejisi',
        'Backlink analizi',
        'Aylık sıralama raporları',
        'Rakip analizi',
        'Yerel SEO',
      ],
      en: [
        'Technical SEO audit',
        'Keyword strategy',
        'On-page optimization',
        'Content strategy',
        'Backlink analysis',
        'Monthly ranking reports',
        'Competitor analysis',
        'Local SEO',
      ],
    },
    deliveryTime: { tr: 'Sürekli hizmet', en: 'Ongoing service' },
    supportLevel: { tr: 'Aylık strateji görüşmeleri', en: 'Monthly strategy calls' },
    process: {
      tr: [
        'Site denetimi',
        'Strateji geliştirme',
        'Teknik düzeltmeler',
        'İçerik optimizasyonu',
        'Link building',
        'İzleme ve raporlama',
      ],
      en: [
        'Site audit',
        'Strategy development',
        'Technical fixes',
        'Content optimization',
        'Link building',
        'Monitoring and reporting',
      ],
    },
    faq: [
      {
        question: { tr: 'SEO sonuçları ne kadar sürede görülür?', en: 'How long does it take to see SEO results?' },
        answer: {
          tr: 'SEO uzun vadeli bir stratejidir. İlk sonuçlar genellikle 3-6 ay içinde görülmeye başlar.',
          en: 'SEO is a long-term strategy. Initial results are usually seen within 3-6 months.',
        },
      },
    ],
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}

export function getServicesByCategory(category: 'web' | 'marketing' | 'combo' | 'all'): Service[] {
  if (category === 'all') return services
  return services.filter((s) => s.category === category)
}
