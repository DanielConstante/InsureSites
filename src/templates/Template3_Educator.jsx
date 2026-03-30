import { useBuilder } from '@/context/BuilderContext'
import { translations } from '@/lib/i18n'
import { BookOpen, Download, Clock, Play, Mail, Tag, Filter, TrendingUp, Stethoscope, Sun, Scale, FileText, DollarSign, ListChecks, FileCheck } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const allArticlesEn = [
  { category: 'IUL', title: 'How Indexed Universal Life Can Replace Your 401k', excerpt: 'Discover the tax advantages of IUL and why thousands of Americans are switching their retirement strategy.', time: '5 min read', date: 'Dec 12', icon: TrendingUp },
  { category: 'Medicare', title: 'The 5 Medicare Mistakes That Cost Retirees Thousands', excerpt: 'Avoid these common pitfalls when enrolling in Medicare coverage for the first time.', time: '7 min read', date: 'Dec 8', icon: Stethoscope },
  { category: 'Retirement', title: 'Safe Money Strategies for a Volatile Market', excerpt: 'How to protect your retirement savings from market downturns using fixed and indexed products.', time: '6 min read', date: 'Dec 1', icon: Sun },
  { category: 'IUL', title: 'IUL vs Whole Life: Which Is Right For You?', excerpt: 'A clear comparison of the two most popular permanent life insurance policies on the market.', time: '8 min read', date: 'Nov 28', icon: Scale },
  { category: 'Medicare', title: 'Medicare Advantage vs. Supplement: The Complete Guide', excerpt: 'Everything you need to know before choosing between Medicare Advantage and Medigap plans.', time: '10 min read', date: 'Nov 20', icon: FileText },
  { category: 'Retirement', title: 'Annuities Explained: Pros, Cons & Who Should Buy One', excerpt: 'A balanced look at fixed annuities and how they fit into a modern retirement income plan.', time: '9 min read', date: 'Nov 15', icon: DollarSign },
]

const allArticlesEs = [
  { category: 'IUL', title: 'Cómo el Seguro de Vida Indexado Puede Reemplazar Tu 401k', excerpt: 'Descubre las ventajas fiscales del IUL y por qué miles de estadounidenses están cambiando su estrategia de jubilación.', time: '5 min', date: '12 Dic', icon: TrendingUp },
  { category: 'Medicare', title: 'Los 5 Errores de Medicare que Cuestan Miles a los Jubilados', excerpt: 'Evita estos errores comunes al inscribirte en Medicare por primera vez.', time: '7 min', date: '8 Dic', icon: Stethoscope },
  { category: 'Retirement', title: 'Estrategias de Dinero Seguro para un Mercado Volátil', excerpt: 'Cómo proteger tus ahorros para el retiro de las caídas del mercado.', time: '6 min', date: '1 Dic', icon: Sun },
  { category: 'IUL', title: 'IUL vs Vida Entera: ¿Cuál es el Correcto para Ti?', excerpt: 'Una comparación clara de las dos pólizas de seguro de vida más populares.', time: '8 min', date: '28 Nov', icon: Scale },
  { category: 'Medicare', title: 'Medicare Advantage vs. Suplemento: La Guía Completa', excerpt: 'Todo lo que necesitas saber antes de elegir entre Medicare Advantage y Medigap.', time: '10 min', date: '20 Nov', icon: FileText },
  { category: 'Retirement', title: 'Anualidades Explicadas: Pros, Contras y Quién Debe Comprar', excerpt: 'Una mirada equilibrada a las anualidades fijas y cómo encajan en un plan de ingreso para la jubilación.', time: '9 min', date: '15 Nov', icon: DollarSign },
]

const resourcesEn = [
  { title: 'Medicare Guide 2025', desc: 'Complete 28-page enrollment guide', downloads: '2.4K', icon: FileText, size: '2.1 MB' },
  { title: 'IUL Explained', desc: 'Plain-English breakdown of IUL policies', downloads: '1.8K', icon: FileCheck, size: '1.4 MB' },
  { title: 'Retirement Checklist', desc: '30-point pre-retirement guide', downloads: '3.1K', icon: ListChecks, size: '0.8 MB' },
]

const resourcesEs = [
  { title: 'Guía de Medicare 2025', desc: 'Guía completa de inscripción de 28 páginas', downloads: '2.4K', icon: FileText, size: '2.1 MB' },
  { title: 'IUL Explicado', desc: 'Desglose en lenguaje sencillo de pólizas IUL', downloads: '1.8K', icon: FileCheck, size: '1.4 MB' },
  { title: 'Lista de Jubilación', desc: 'Guía de 30 puntos pre-jubilación', downloads: '3.1K', icon: ListChecks, size: '0.8 MB' },
]

const categoriesEn = ['All', 'IUL', 'Medicare', 'Retirement']
const categoriesEs = ['Todos', 'IUL', 'Medicare', 'Jubilación']

export default function Template3_Educator({ darkMode = false }) {
  const { customization, language, device } = useBuilder()
  const isMobile = device === 'mobile'
  const t = translations[language]?.templates?.educator || {}
  const [activeCategory, setActiveCategory] = useState('All')
  const [email, setEmail] = useState('')

  const isEs = language === 'es'
  const allArticles = isEs ? allArticlesEs : allArticlesEn
  const resources = isEs ? resourcesEs : resourcesEn
  const categories = isEs ? categoriesEs : categoriesEn

  const colors = {
    bg: 'var(--theme-bg)',
    bgAlt: 'var(--theme-bg-alt)',
    text: 'var(--theme-text)',
    textLight: 'var(--theme-text-light)',
    border: 'var(--theme-border)',
    card: 'var(--theme-card)',
  }

  const filtered = activeCategory === (isEs ? 'Todos' : 'All') ? allArticles : allArticles.filter((a) => a.category === activeCategory)

  return (
    <div className="font-sans" style={{ color: colors.text, background: colors.bg }}>

      {/* ── NAV ────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 shadow-sm border-b" style={{ background: colors.card, borderColor: colors.border }}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen size={22} style={{ color: 'var(--color-primary)' }} />
            <span className="font-black text-xl" style={{ color: 'var(--color-primary)' }}>{customization.agencyName}</span>
          </div>
          <div className={`${isMobile ? 'hidden' : 'flex'} items-center gap-6 text-sm font-medium`} style={{ color: 'var(--color-text-light)' }}>
            {[t.nav?.articles || 'Articles', t.nav?.resources || 'Resources', t.nav?.about || 'About', t.nav?.contact || 'Contact'].map((item) => (
              <a key={item} href="#" className="hover:text-primary transition-colors" style={{ '--hover-color': 'var(--color-primary)' }}>{item}</a>
            ))}
          </div>
          <button className="px-5 py-2.5 rounded-xl text-sm font-bold text-white shadow-md hover:-translate-y-0.5 transition-all"
            style={{ background: 'var(--color-primary)' }}>
            {t.newsletter?.title || 'Subscribe Free'}
          </button>
        </div>
      </nav>

      {/* ── HERO with VIDEO ─────────────────────────── */}
      <section className="px-6 py-20 text-white" style={{ background: `linear-gradient(135deg, var(--color-primary-dark), var(--color-primary))` }}>
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/30 text-xs font-semibold text-white/80 mb-5">
            <BookOpen size={12} /> {t.hero?.badge || 'Insurance Education Hub'}
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-4">{customization.headline}</h1>
          <p className="text-xl text-white/70 mb-10">{customization.subheadline}</p>

          {/* Video placeholder */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-black/30 border border-white/20 mx-auto max-w-2xl"
            style={{ aspectRatio: '16/9' }}>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center cursor-pointer hover:bg-white/30 hover:scale-110 transition-all">
                <Play size={28} className="text-white ml-1.5" fill="white" />
              </div>
              <p className="text-white/70 text-sm max-w-xs text-center">
                {isEs ? '"Entendiendo tus Opciones de Seguro en 2025" · 18 min' : '"Understanding Your Insurance Options in 2025" · 18 min'}
              </p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          {/* Newsletter quick signup */}
          <div className="flex gap-3 justify-center mt-10 max-w-md mx-auto">
            <input
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-white/40"
            />
            <button className="px-5 py-3 rounded-xl font-bold text-slate-900 whitespace-nowrap"
              style={{ background: 'var(--color-secondary)' }}>
              {isEs ? 'Suscribirse' : 'Subscribe'}
            </button>
          </div>
          <p className="text-white/40 text-xs mt-2">{isEs ? 'Únete a 5,000+ lectores. Sin spam. Cancela cuando quieras.' : 'Join 5,000+ readers. No spam. Unsubscribe anytime.'}</p>
        </div>
      </section>

      {/* ── FEATURED VIDEO SECTION ─────────────────── */}
      <section className="px-6 py-16 border-b" style={{ borderColor: 'var(--color-bg-alt)' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-black mb-8" style={{ color: 'var(--color-primary)' }}>{t.videos?.title || 'Featured Videos'}</h2>
          <div className={`grid grid-cols-1 ${!isMobile && 'md:grid-cols-3'} gap-5`}>
            {[
              { titleEn: 'IUL vs 401k — Which Wins?', titleEs: 'IUL vs 401k — ¿Cuál Gana?', duration: '12 min', viewsEn: '4.2K views', viewsEs: '4.2K vistas', icon: TrendingUp },
              { titleEn: 'Medicare Open Enrollment Explained', titleEs: 'Inscripción Abierta de Medicare Explicada', duration: '18 min', viewsEn: '6.8K views', viewsEs: '6.8K vistas', icon: Stethoscope },
              { titleEn: 'How to Build Tax-Free Retirement', titleEs: 'Cómo Construir un Retiro Libre de Impuestos', duration: '24 min', viewsEn: '9.1K views', viewsEs: '9.1K vistas', icon: Sun },
            ].map((video, i) => {
              const VidIcon = video.icon
              return (
              <div key={i} className="rounded-2xl overflow-hidden hover:shadow-lg transition-all cursor-pointer group" style={{ background: colors.card, borderColor: colors.border }}>
                <div className="relative flex items-center justify-center h-36"
                  style={{ background: 'var(--color-bg-alt)' }}>
                  <VidIcon size={48} style={{ color: 'var(--color-primary)' }} />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                      <Play size={16} fill="currentColor" style={{ color: 'var(--color-primary)' }} />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-sm mb-1" style={{ color: 'var(--color-primary)' }}>{isEs ? video.titleEs : video.titleEn}</h3>
                  <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--color-text-light)' }}>
                    <Clock size={11} /> {video.duration} · {isEs ? video.viewsEs : video.viewsEn}
                  </div>
                </div>
              </div>
            )})}
          </div>
        </div>
      </section>

      {/* ── RESOURCES GRID ─────────────────────────── */}
      <section className="px-6 py-16" style={{ background: 'var(--color-bg-alt)' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-black mb-2" style={{ color: 'var(--color-primary)' }}>{t.resources?.title || 'Free Resources'}</h2>
          <p className="mb-8" style={{ color: 'var(--color-text-light)' }}>{t.resources?.subtitle || 'Download our guides — no email required'}</p>
          <div className={`grid grid-cols-1 ${!isMobile && 'md:grid-cols-3'} gap-5`}>
            {resources.map((r, i) => {
              const ResIcon = r.icon
              return (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="rounded-2xl p-6 shadow-sm hover:shadow-md transition-all" style={{ background: colors.card, borderColor: colors.border }}
              >
                <div className="w-14 h-14 rounded-xl mb-4 flex items-center justify-center" style={{ background: 'var(--color-bg-alt)' }}>
                  <ResIcon size={28} style={{ color: 'var(--color-primary)' }} />
                </div>
                <h3 className="font-black mb-1" style={{ color: 'var(--color-primary)' }}>{r.title}</h3>
                <p className="text-sm mb-4" style={{ color: 'var(--color-text-light)' }}>{r.desc}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs" style={{ color: 'var(--color-text-light)' }}>
                    <Download size={12} className="inline mr-1" />{r.downloads} {isEs ? 'descargas' : 'downloads'}
                  </span>
                  <span className="text-xs bg-slate-100 px-2 py-0.5 rounded font-mono text-slate-500">{r.size}</span>
                </div>
                <button className="w-full py-2.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2"
                  style={{ background: 'var(--color-primary)' }}>
                  <Download size={14} /> {isEs ? 'Descargar Gratis' : 'Download Free'}
                </button>
              </motion.div>
            )})}
          </div>
        </div>
      </section>

      {/* ── ARTICLES WITH CATEGORY FILTER ──────────── */}
      <section className="px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-black" style={{ color: 'var(--color-primary)' }}>{t.articles?.title || 'Latest Articles'}</h2>
              <p className="text-sm mt-1" style={{ color: 'var(--color-text-light)' }}>{filtered.length} {isEs ? 'artículos' : 'articles'}</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Filter size={14} style={{ color: 'var(--color-text-light)' }} />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-4 py-1.5 rounded-full text-sm font-semibold border transition-all"
                  style={{
                    background: activeCategory === cat ? 'var(--color-primary)' : 'transparent',
                    borderColor: activeCategory === cat ? 'var(--color-primary)' : 'var(--color-bg-alt)',
                    color: activeCategory === cat ? 'white' : 'var(--color-text-light)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={`grid grid-cols-1 ${!isMobile && 'md:grid-cols-2'} gap-5`}
            >
              {filtered.map((art, i) => {
                const ArtIcon = art.icon
                return (
                <div key={i} className="flex gap-4 p-5 rounded-2xl hover:shadow-md transition-all cursor-pointer group" style={{ background: colors.card, borderColor: colors.border }}>
                  <div className="w-16 h-16 rounded-xl shrink-0 flex items-center justify-center"
                    style={{ background: 'var(--color-bg-alt)' }}>
                    <ArtIcon size={28} style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ background: 'var(--color-primary)' }}>
                        {art.category}
                      </span>
                      <span className="text-xs flex items-center gap-1" style={{ color: 'var(--color-text-light)' }}>
                        <Clock size={11} /> {art.time}
                      </span>
                      <span className="text-xs" style={{ color: 'var(--color-text-light)' }}>{art.date}</span>
                    </div>
                    <h3 className="font-bold text-sm mb-1 group-hover:underline" style={{ color: 'var(--color-primary)' }}>{art.title}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-light)' }}>{art.excerpt}</p>
                  </div>
                </div>
              )})}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── NEWSLETTER SIGNUP ──────────────────────── */}
      <section className="px-6 py-20 text-center text-white"
        style={{ background: `linear-gradient(135deg, var(--color-primary), var(--color-primary-light))` }}>
        <Mail size={36} className="mx-auto mb-5 opacity-70" />
        <h2 className="text-3xl font-black mb-3">{isEs ? 'Recibe Tips de Seguros Cada Martes' : 'Get Insurance Tips Every Tuesday'}</h2>
        <p className="text-white/70 mb-8 max-w-xl mx-auto">
          {isEs
            ? 'Únete a 5,000+ profesionales y consumidores de seguros que reciben insights cada semana. Completamente gratis, para siempre.'
            : 'Join 5,000+ insurance professionals and consumers getting actionable insights every week. Completely free, forever.'}
        </p>
        <div className="flex gap-3 justify-center max-w-md mx-auto">
          <input
            placeholder="your@email.com"
            className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none"
          />
          <button className="px-6 py-3 rounded-xl font-bold text-slate-900 whitespace-nowrap" style={{ background: 'var(--color-secondary)' }}>
            {isEs ? 'Unirse Gratis' : 'Join Free'}
          </button>
        </div>
        <p className="text-white/40 text-xs mt-3">{isEs ? 'Sin spam · Cancela cuando quieras · ' : 'No spam · Unsubscribe anytime · '}{customization.agencyName}</p>
      </section>

      {/* ── FOOTER ─────────────────────────────────── */}
      <footer className="px-6 py-10 border-t" style={{ borderColor: 'var(--color-bg-alt)' }}>
        <div className={`max-w-5xl mx-auto flex ${isMobile ? 'flex-col text-center' : 'flex-row'} justify-between items-center gap-4 text-sm`} style={{ color: 'var(--color-text-light)' }}>
          <div className="flex items-center gap-2">
            <BookOpen size={18} style={{ color: 'var(--color-primary)' }} />
            <span className="font-bold" style={{ color: 'var(--color-primary)' }}>{customization.agencyName}</span>
          </div>
          <p>{isEs ? 'Licencia #' : 'License #'}{customization.license} · {customization.city} · {customization.email}</p>
          <p>© {new Date().getFullYear()} {isEs ? 'Todos los derechos reservados.' : 'All rights reserved.'}</p>
        </div>
      </footer>
    </div>
  )
}
