import { useBuilder } from '@/context/BuilderContext'
import { translations } from '@/lib/i18n'
import { CheckCircle, Clock, Shield, Star, Phone, Users, TrendingDown, Award, ChevronDown, Zap, Gift } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqsEn = [
  { q: 'Is this really free?', a: 'Yes — our consultation and quote comparison are 100% free with zero obligation to buy anything.' },
  { q: 'How much can I actually save?', a: 'Most clients save between $50–$300/month depending on their current coverage and age.' },
  { q: 'How long does the analysis take?', a: 'Just 15 minutes by phone or video call. We do all the research beforehand.' },
  { q: 'Am I eligible for Medicare?', a: 'If you are 65+ or have a qualifying disability, you likely qualify. We\'ll confirm in 2 minutes.' },
]

const faqsEs = [
  { q: '¿Es realmente gratis?', a: 'Sí — nuestra consulta y comparación de cotizaciones son 100% gratuitas sin ninguna obligación de comprar.' },
  { q: '¿Cuánto puedo ahorrar realmente?', a: 'La mayoría de los clientes ahorran entre $50–$300/mes dependiendo de su cobertura actual y edad.' },
  { q: '¿Cuánto tiempo dura el análisis?', a: 'Solo 15 minutos por teléfono o videollamada. Hacemos toda la investigación de antemano.' },
  { q: '¿Soy elegible para Medicare?', a: 'Si tiene 65+ años o una discapacidad calificada, probablemente califique. Lo confirmamos en 2 minutos.' },
]

const benefitsEn = [
  'No obligation, completely free analysis',
  'Save up to 40% on your current premiums',
  'Access to top-rated carriers nationwide',
  '15-minute consultation, no pressure',
]

const benefitsEs = [
  'Sin compromiso, análisis completamente gratis',
  'Ahorra hasta el 40% en tus primas actuales',
  'Acceso a las mejores aseguradoras del país',
  'Consulta de 15 minutos, sin presión',
]

const socialProofEn = [
  { icon: Users, value: '2,400+', label: 'Clients Served' },
  { icon: TrendingDown, value: '$180', label: 'Avg Monthly Savings' },
  { icon: Star, value: '4.9/5', label: 'Google Rating' },
  { icon: Award, value: '10+', label: 'Years Experience' },
]

const socialProofEs = [
  { icon: Users, value: '2,400+', label: 'Clientes Atendidos' },
  { icon: TrendingDown, value: '$180', label: 'Ahorro Mensual Promedio' },
  { icon: Star, value: '4.9/5', label: 'Calificación Google' },
  { icon: Award, value: '10+', label: 'Años de Experiencia' },
]

const storiesEn = [
  { name: 'Linda M., 68', before: '$420/mo', after: '$210/mo', savings: 'Saved $210/mo', quote: 'Cut my Medicare supplement premium in half! The process was so easy and fast.', avatar: Users, stars: 5 },
  { name: 'Carlos & Rosa R.', before: 'No life coverage', after: '$500K IUL Policy', savings: 'Now fully protected', quote: 'Finally have peace of mind for our family. They found us a policy we could actually afford.', avatar: Users, stars: 5 },
]

const storiesEs = [
  { name: 'Linda M., 68', before: '$420/mes', after: '$210/mes', savings: 'Ahorraron $210/mes', quote: '¡Reduje a la mitad mi prima de suplemento de Medicare! El proceso fue muy fácil y rápido.', avatar: Users, stars: 5 },
  { name: 'Carlos y Rosa R.', before: 'Sin cobertura de vida', after: 'Póliza IUL $500K', savings: 'Ahora completamente protegidos', quote: 'Por fin tenemos tranquilidad para nuestra familia. Nos encontraron una póliza que realmente podíamos pagar.', avatar: Users, stars: 5 },
]

export default function Template2_Climber({ darkMode = false }) {
  const { customization, language, device } = useBuilder()
  const isMobile = device === 'mobile'
  const t = translations[language]
  const [form, setForm] = useState({ name: '', phone: '', email: '' })
  const [openFaq, setOpenFaq] = useState(null)
  const isEs = language === 'es'
  const benefits = isEs ? benefitsEs : benefitsEn
  const socialProof = isEs ? socialProofEs : socialProofEn
  const faqs = isEs ? faqsEs : faqsEn
  const stories = isEs ? storiesEs : storiesEn

  const colors = {
    bg: 'var(--theme-bg)',
    bgAlt: 'var(--theme-bg-alt)',
    text: 'var(--theme-text)',
    textLight: 'var(--theme-text-light)',
    border: 'var(--theme-border)',
    card: 'var(--theme-card)',
  }

  return (
    <div className="font-sans" style={{ color: colors.text, background: colors.bg }}>

      {/* ── URGENCY BANNER ─────────────────────────── */}
      <div className="text-center py-2.5 text-sm font-bold" style={{ background: 'var(--color-secondary)', color: '#0f172a' }}>
        <Zap size={13} className="inline mr-1.5" />
        {isEs ? 'TIEMPO LIMITADO: Solo 4 citas disponibles esta semana — ¡Actúa ahora!' : 'LIMITED TIME: Only 4 consultation spots left this week — Act now!'}
      </div>

      {/* ── NAV ────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 shadow-sm" style={{ background: 'var(--color-primary)' }}>
        <span className="text-white font-black text-lg">{customization.agencyName}</span>
        <div className={`${isMobile ? 'hidden' : 'flex'} items-center gap-4 text-white/70 text-sm`}>
          <span className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-white/10 border border-white/20">
            <Shield size={12} /> {isEs ? 'Licenciado y Asegurado' : 'Licensed & Insured'}
          </span>
          <span className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-white/10 border border-white/20">
            <Star size={12} style={{ color: 'var(--color-secondary)' }} /> {isEs ? 'Calificación 4.9/5' : '4.9/5 Rating'}
          </span>
        </div>
        <a href={`tel:${customization.phone}`}
          className="flex items-center gap-2 text-white font-bold text-sm hover:text-secondary transition-colors">
          <Phone size={16} /> {customization.phone}
        </a>
      </nav>

      {/* ── HERO + FORM ────────────────────────────── */}
      <section className="px-6 py-16" style={{ background: `linear-gradient(135deg, var(--color-primary-dark), var(--color-primary))` }}>
        <div className={`max-w-6xl mx-auto grid grid-cols-1 ${!isMobile && 'md:grid-cols-2'} gap-12 items-center`}>
          <div className="text-white">
            {/* Offer badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-6 text-slate-900"
              style={{ background: 'var(--color-secondary)' }}>
              <Gift size={16} className="inline" /> {isEs ? 'Análisis Gratis + Tarjeta de $25' : 'Free Analysis + $25 Gift Card'}
            </div>
            <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4">{customization.headline}</h1>
            <p className="text-xl text-white/70 mb-8">{customization.subheadline}</p>

            {/* Benefits */}
            <ul className="flex flex-col gap-3 mb-8">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3 text-base">
                  <CheckCircle size={18} className="text-green-400 shrink-0 mt-0.5" />
                  <span className="text-white/85">{b}</span>
                </li>
              ))}
            </ul>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: Shield, en: 'Licensed Agent', es: 'Agente Licenciado' },
                { icon: Clock, en: '15-Min Call', es: 'Llamada 15 Min' },
                { icon: Award, en: 'BBB Accredited', es: 'Acreditado BBB' },
              ].map(({ icon: Icon, en, es }) => (
                <span key={en} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-xs font-semibold text-white/80">
                  <Icon size={13} /> {isEs ? es : en}
                </span>
              ))}
            </div>
          </div>

          {/* ── LEAD CAPTURE FORM ──────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl p-8 shadow-2xl"
            style={{ background: colors.card }}
          >
            <h3 className="text-2xl font-black mb-1" style={{ color: 'var(--color-primary)' }}>
              {isEs ? 'Obtener Mi Análisis Gratis' : 'Get My Free Analysis'}
            </h3>
            <p className="text-sm mb-6" style={{ color: colors.textLight }}>
              {isEs ? 'Únete a 2,400+ familias que ahorraron este mes' : 'Join 2,400+ families who saved this month'}
            </p>
            <div className="flex flex-col gap-4">
              {[
                { label: t.form.name, key: 'name', type: 'text', placeholder: isEs ? 'Tu nombre completo' : 'Your full name' },
                { label: t.form.phone, key: 'phone', type: 'tel', placeholder: '(555) 123-4567' },
                { label: t.form.email, key: 'email', type: 'email', placeholder: 'you@email.com' },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key}>
                  <label className="text-xs font-bold block mb-1.5" style={{ color: colors.textLight }}>{label} *</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border-2 text-sm focus:outline-none transition-all"
                    style={{
                      borderColor: colors.border,
                      background: colors.bgAlt,
                      color: colors.text,
                    }}
                  />
                </div>
              ))}
              <button className="w-full py-4 rounded-xl font-black text-slate-900 shadow-lg hover:-translate-y-0.5 transition-all text-base"
                style={{ background: `linear-gradient(135deg, var(--color-secondary), var(--color-secondary-light))` }}>
                {t.form.submit} →
              </button>
              <p className="text-xs text-center" style={{ color: colors.textLight }}>{t.form.consent}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SOCIAL PROOF BAR ───────────────────────── */}
      <section style={{ background: 'var(--color-primary-dark)' }}>
        <div className={`max-w-5xl mx-auto px-6 py-8 grid ${isMobile ? 'grid-cols-2' : 'grid-cols-4'} gap-6`}>
          {socialProof.map((stat, i) => (
            <div key={i} className="text-center">
              <stat.icon size={24} className="mx-auto mb-2" style={{ color: 'var(--color-secondary)' }} />
              <p className="text-3xl font-black" style={{ color: 'var(--color-secondary)' }}>{stat.value}</p>
              <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CLIENT WINS (BEFORE/AFTER) ─────────────── */}
      <section className="px-6 py-16" style={{ background: colors.bgAlt }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-center mb-2" style={{ color: 'var(--color-primary)' }}>
            {isEs ? 'Resultados Reales de Clientes Reales' : 'Real Results from Real Clients'}
          </h2>
          <p className="text-center mb-10" style={{ color: colors.textLight }}>
            {isEs ? 'Mira lo que nuestros clientes ahorraron este mes' : 'See what our clients saved this month'}
          </p>
          <div className={`grid grid-cols-1 ${!isMobile && 'md:grid-cols-2'} gap-6`}>
            {stories.map((story, i) => {
              const AvatarIcon = story.avatar
              return (
              <div key={i} className="rounded-2xl p-6 shadow-sm" style={{ background: colors.card, borderColor: colors.border }}>
                <div className="flex items-center gap-4 mb-5 pb-4" style={{ borderColor: colors.border, borderBottomWidth: 1, borderBottomStyle: 'solid' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'var(--color-bg-alt)' }}>
                    <AvatarIcon size={24} style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <div>
                    <p className="font-bold" style={{ color: 'var(--color-primary)' }}>{story.name}</p>
                    <div className="flex gap-0.5 mt-1">
                      {Array.from({ length: story.stars }).map((_, j) => (
                        <Star key={j} size={12} fill="currentColor" style={{ color: 'var(--color-secondary)' }} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-1 bg-red-50 rounded-xl p-3 text-center border border-red-100">
                    <p className="text-xs font-bold text-red-500 mb-1">{isEs ? 'ANTES' : 'BEFORE'}</p>
                    <p className="font-black" style={{ color: 'var(--color-text)' }}>{story.before}</p>
                  </div>
                  <span className="text-2xl font-black text-slate-300">→</span>
                  <div className="flex-1 bg-green-50 rounded-xl p-3 text-center border border-green-100">
                    <p className="text-xs font-bold text-green-600 mb-1">{isEs ? 'DESPUÉS' : 'AFTER'}</p>
                    <p className="font-black" style={{ color: 'var(--color-primary)' }}>{story.after}</p>
                  </div>
                </div>
                <p className="text-xs font-semibold text-green-600 mb-3">✓ {story.savings}</p>
                <p className="text-sm italic" style={{ color: 'var(--color-text-light)' }}>"{story.quote}"</p>
              </div>
            )})}
          </div>
        </div>
      </section>

      {/* ── AVERAGE SAVINGS CALCULATOR DISPLAY ──── */}
      <section className="px-6 py-14 text-center text-white"
        style={{ background: `linear-gradient(135deg, var(--color-primary), var(--color-primary-light))` }}>
        <div className="max-w-3xl mx-auto">
          <p className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-3">
            {isEs ? 'Ahorro Promedio del Cliente' : 'Average Client Savings'}
          </p>
          <p className="text-7xl font-black mb-3" style={{ color: 'var(--color-secondary)' }}>$180</p>
          <p className="text-xl text-white/70 mb-6">
            {isEs ? 'por mes · $2,160 por año' : 'per month · $2,160 per year'}
          </p>
          <button className="px-8 py-4 rounded-xl font-bold text-slate-900 shadow-xl hover:-translate-y-0.5 transition-all"
            style={{ background: 'var(--color-secondary)' }}>
            {isEs ? 'Descubre Cuánto PUEDES Ahorrar' : 'Find Out How Much YOU Can Save'}
          </button>
        </div>
      </section>

      {/* ── GUARANTEE ──────────────────────────────── */}
      <section className="px-6 py-16 text-center">
        <div className="max-w-xl mx-auto">
          <Shield size={64} className="mx-auto mb-5" style={{ color: 'var(--color-secondary)' }} />
          <h2 className="text-2xl md:text-3xl font-black mb-3" style={{ color: 'var(--color-primary)' }}>
            {isEs ? 'Garantía de Satisfacción de 90 Días' : '90-Day Satisfaction Guarantee'}
          </h2>
          <p className="leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
            {isEs
              ? 'Si no estás completamente satisfecho con nuestro servicio en 90 días, reembolsamos cualquier tarifa — sin preguntas. Esa es nuestra promesa.'
              : 'If you\'re not completely satisfied with our service within 90 days, we\'ll refund any fees — no questions asked. That\'s our promise to you.'}
          </p>
        </div>
      </section>

      {/* ── FAQ ACCORDION ──────────────────────────── */}
      <section className="px-6 pb-16" style={{ background: 'var(--color-bg-alt)' }}>
        <div className="max-w-2xl mx-auto pt-12">
          <h2 className="text-2xl font-black text-center mb-8" style={{ color: 'var(--color-primary)' }}>
            {isEs ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
          </h2>
          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-2xl overflow-hidden shadow-sm" style={{ background: colors.card, borderColor: colors.border }}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-bold transition-colors"
                  style={{ color: 'var(--color-primary)' }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown size={16} className={`transition-transform duration-300 text-slate-400 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                      <p className="px-5 pb-5 text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STICKY MOBILE CTA ──────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden z-50 p-4 border-t"
        style={{ background: 'var(--color-primary)', borderColor: 'rgba(255,255,255,0.1)' }}>
        <button className="w-full py-4 rounded-xl font-black text-slate-900 shadow-xl flex items-center justify-center gap-2"
          style={{ background: 'var(--color-secondary)' }}>
          <Phone size={18} /> {isEs ? 'Llamar Ahora — Análisis Gratis' : 'Call Now — Free Analysis'}
        </button>
      </div>

      <footer className="px-6 py-8 text-center text-sm" style={{ background: 'var(--color-primary-dark)', color: 'rgba(255,255,255,0.5)' }}>
        <p className="text-white font-bold mb-1">{customization.agencyName}</p>
        <p>{isEs ? 'Licencia #' : 'License #'}{customization.license} · {customization.city}</p>
        <p className="mt-1">© {new Date().getFullYear()} {isEs ? 'Todos los derechos reservados.' : 'All rights reserved.'}</p>
      </footer>
    </div>
  )
}
