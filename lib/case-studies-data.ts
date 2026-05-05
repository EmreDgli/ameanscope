export interface CaseStudy {
  id: string
  slug: string
  name: string
  industry: { tr: string; en: string }
  tagline: { tr: string; en: string }
  metric: string
  metricLabel: { tr: string; en: string }
  gradient: string
  challenge: { tr: string; en: string }
  solution: { tr: string; en: string }
  results: { tr: string; en: string }
  metrics: {
    value: string
    label: { tr: string; en: string }
  }[]
  testimonial: {
    quote: { tr: string; en: string }
    author: string
    role: { tr: string; en: string }
  }
  services: string[]
  timeline: { tr: string; en: string }
}

export const caseStudies: CaseStudy[] = [
  {
    id: '1',
    slug: 'client-a',
    name: 'Client A',
    industry: { tr: 'E-Ticaret / Yapay Çim', en: 'E-Commerce / Artificial Turf' },
    tagline: {
      tr: 'Leads arttı. Maliyetler düştü. Büyüme sağlandı.',
      en: 'Leads up. Costs down. Growth achieved.',
    },
    metric: '+340%',
    metricLabel: { tr: 'Gelir Artışı', en: 'Revenue Growth' },
    gradient: 'from-blue-600 to-blue-800',
    challenge: {
      tr: 'Client A, e-ticaret sektöründe faaliyet gösteren bir yapay çim şirketiydi. Dijital pazarlama konusunda deneyimsizlerdi ve organik trafikle yeterli müşteri çekemiyorlardı. Reklam bütçelerini verimli kullanamıyorlardı.',
      en: 'Client A was an artificial turf company operating in the e-commerce sector. They were inexperienced in digital marketing and could not attract enough customers with organic traffic. They could not use their advertising budget efficiently.',
    },
    solution: {
      tr: 'Kapsamlı bir dijital strateji geliştirdik. Google Ads kampanyaları oluşturduk, web sitesini yeniden tasarladık ve SEO optimizasyonu yaptık. Dönüşüm odaklı landing page\'ler hazırladık ve retargeting kampanyaları başlattık.',
      en: 'We developed a comprehensive digital strategy. We created Google Ads campaigns, redesigned the website and performed SEO optimization. We prepared conversion-focused landing pages and launched retargeting campaigns.',
    },
    results: {
      tr: '3 ay içinde gelirlerinde %340 artış sağladık. Lead maliyetini %45 düşürdük ve dönüşüm oranını 3 kat artırdık. Müşteri artık pazarlama stratejisini tamamen dijitale taşıdı.',
      en: 'We achieved a 340% increase in their revenue within 3 months. We reduced lead cost by 45% and tripled the conversion rate. The client has now completely moved their marketing strategy to digital.',
    },
    metrics: [
      { value: '+340%', label: { tr: 'Gelir Artışı', en: 'Revenue Growth' } },
      { value: '-45%', label: { tr: 'Lead Maliyeti', en: 'Lead Cost' } },
      { value: '3x', label: { tr: 'Dönüşüm Oranı', en: 'Conversion Rate' } },
      { value: '2.5M+', label: { tr: 'Toplam Gösterim', en: 'Total Impressions' } },
    ],
    testimonial: {
      quote: {
        tr: 'AMEAN Space ile çalışmak işimizi tamamen değiştirdi. Profesyonel yaklaşımları ve sonuç odaklı stratejileri sayesinde hedeflerimizin çok ötesine geçtik.',
        en: 'Working with AMEAN Space completely changed our business. Thanks to their professional approach and result-oriented strategies, we exceeded our goals.',
      },
      author: 'Ahmet Y.',
      role: { tr: 'CEO, Client A', en: 'CEO, Client A' },
    },
    services: ['Google Ads', 'Web Design', 'SEO'],
    timeline: { tr: '3 ay', en: '3 months' },
  },
  {
    id: '2',
    slug: 'client-b',
    name: 'Client B',
    industry: { tr: 'Oto Taşımacılık', en: 'Auto Transport' },
    tagline: {
      tr: 'Gerçek sonuçlar. Gerçek büyüme. Gerçekten hızlı.',
      en: 'Real results. Real growth. Real fast.',
    },
    metric: '10x',
    metricLabel: { tr: 'Lead Hacmi', en: 'Lead Volume' },
    gradient: 'from-green-600 to-green-800',
    challenge: {
      tr: 'Client B, oto taşımacılık sektöründe faaliyet gösteriyordu. Rekabetçi pazarda fark yaratamıyorlardı ve lead hacmi çok düşüktü. Mevcut reklam kampanyaları verimsiz çalışıyordu.',
      en: 'Client B was operating in the auto transport sector. They could not make a difference in the competitive market and lead volume was very low. Existing advertising campaigns were running inefficiently.',
    },
    solution: {
      tr: 'Sektöre özel anahtar kelime stratejisi geliştirdik. Yerel SEO optimizasyonu yaptık ve Google Ads kampanyalarını sıfırdan yapılandırdık. CRM entegrasyonu ile lead takip sistemi kurduk.',
      en: 'We developed an industry-specific keyword strategy. We performed local SEO optimization and restructured Google Ads campaigns from scratch. We set up a lead tracking system with CRM integration.',
    },
    results: {
      tr: 'Lead hacmini 10 katına çıkardık. Aynı bütçeyle çok daha fazla müşteri adayı elde ettik. Müşteri artık sektörünün öncü firmalarından biri haline geldi.',
      en: 'We increased lead volume 10 times. We obtained many more leads with the same budget. The client has now become one of the leading companies in their industry.',
    },
    metrics: [
      { value: '10x', label: { tr: 'Lead Artışı', en: 'Lead Growth' } },
      { value: '%85', label: { tr: 'Kaliteli Lead', en: 'Quality Leads' } },
      { value: '-35%', label: { tr: 'CPA Düşüşü', en: 'CPA Reduction' } },
      { value: '500+', label: { tr: 'Aylık Lead', en: 'Monthly Leads' } },
    ],
    testimonial: {
      quote: {
        tr: 'Eskiden ayda 50 lead alıyorduk, şimdi 500+ alıyoruz. AMEAN Space gerçekten işini biliyor.',
        en: 'We used to get 50 leads per month, now we get 500+. AMEAN Space really knows what they are doing.',
      },
      author: 'Mehmet K.',
      role: { tr: 'Pazarlama Müdürü, Client B', en: 'Marketing Manager, Client B' },
    },
    services: ['Google Ads', 'SEO', 'CRM'],
    timeline: { tr: '2 ay', en: '2 months' },
  },
  {
    id: '3',
    slug: 'client-c',
    name: 'Client C',
    industry: { tr: 'Oto Tamir', en: 'Auto Repair' },
    tagline: {
      tr: 'Görünürlük arttı. Güven inşa edildi. Lead\'ler geldi.',
      en: 'Visibility up. Trust built. Leads delivered.',
    },
    metric: '-60%',
    metricLabel: { tr: 'CPA Düşüşü', en: 'CPA Reduction' },
    gradient: 'from-purple-600 to-purple-800',
    challenge: {
      tr: 'Client C, yerel oto tamir hizmeti veren bir işletmeydi. Online varlıkları zayıftı ve müşteriler onları bulamıyordu. Lead başına maliyet çok yüksekti ve reklam harcamaları boşa gidiyordu.',
      en: 'Client C was a local auto repair service business. Their online presence was weak and customers could not find them. Cost per lead was very high and advertising spending was wasted.',
    },
    solution: {
      tr: 'Yerel SEO stratejisi geliştirdik ve Google My Business profilini optimize ettik. Meta Ads ile yerel hedefleme yaptık. Müşteri yorumları ve güven inşası kampanyaları başlattık.',
      en: 'We developed a local SEO strategy and optimized their Google My Business profile. We did local targeting with Meta Ads. We launched customer reviews and trust building campaigns.',
    },
    results: {
      tr: 'Lead başına maliyeti %60 düşürdük. Yerel aramalarda 1. sayfaya çıktık. Müşteri yorumları %200 arttı ve güvenilirlik sağlandı.',
      en: 'We reduced cost per lead by 60%. We reached the first page in local searches. Customer reviews increased by 200% and credibility was established.',
    },
    metrics: [
      { value: '-60%', label: { tr: 'CPA Düşüşü', en: 'CPA Reduction' } },
      { value: '#1', label: { tr: 'Yerel Sıralama', en: 'Local Ranking' } },
      { value: '+200%', label: { tr: 'Yorum Artışı', en: 'Review Growth' } },
      { value: '150+', label: { tr: 'Aylık Lead', en: 'Monthly Leads' } },
    ],
    testimonial: {
      quote: {
        tr: 'Artık müşteriler bizi arıyor, biz onları değil. AMEAN Space sayesinde işlerimiz 3 katına çıktı.',
        en: 'Now customers are calling us, not the other way around. Thanks to AMEAN Space, our business has tripled.',
      },
      author: 'Ali S.',
      role: { tr: 'Sahibi, Client C', en: 'Owner, Client C' },
    },
    services: ['Local SEO', 'Meta Ads', 'Google My Business'],
    timeline: { tr: '4 ay', en: '4 months' },
  },
]

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug)
}
