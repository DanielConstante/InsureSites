import { useBuilder } from '@/context/BuilderContext'
import { translations } from '@/lib/i18n'
import { Shield, Phone, Mail, MapPin, CheckCircle, Menu, X, ArrowRight, ChevronDown, Heart, Star, Clock, Umbrella, Lock, ThumbsUp, FileText, Users } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqsEn = [
  { q: 'How much does insurance cost?', a: 'Costs vary based on your age and coverage type. We\'ll send you a personalized quote with no obligation.' },
  { q: 'Do I need a medical exam?', a: 'No. Many of our plans don\'t require a medical exam. The process is quick and easy.' },
  { q: 'How long does approval take?', a: 'Most applications are approved within 24-48 hours. Some even same-day.' },
  { q: 'Can I change my coverage later?', a: 'Yes, you can adjust your coverage at any time. We\'ll help you find the best option.' },
]

const faqsEs = [
  { q: '¿Cuánto cuesta el seguro?', a: 'Los costos varían según tu edad y el tipo de cobertura. Te enviamos una cotización personalizada sin compromiso.' },
  { q: '¿Necesito examen médico?', a: 'No. Muchos de nuestros planes no requieren examen médico. El proceso es rápido y sencillo.' },
  { q: '¿Cuánto tiempo tarda en aprobarse?', a: 'La mayoría de las solicitudes se aprueban en 24-48 horas. Algunos incluso el mismo día.' },
  { q: '¿Puedo cambiar mi cobertura después?', a: 'Sí, puedes ajustar tu cobertura en cualquier momento. Te ayudamos a encontrar la mejor opción.' },
]

const benefitsEn = [
  { icon: Lock, title: 'No Medical Exam', desc: 'Quick approval without medical exams' },
  { icon: Clock, title: 'Fast Process', desc: 'Complete in 5 minutes. Response in 24 hours' },
  { icon: ThumbsUp, title: '100% Online', desc: 'Everything from home. No office visits' },
  { icon: Umbrella, title: 'Flexible Coverage', desc: 'Choose the amount you need to protect your family' },
]

const benefitsEs = [
  { icon: Lock, title: 'Sin Examen Médico', desc: 'Aprobación rápida sin exámenes médicos' },
  { icon: Clock, title: 'Proceso Rápido', desc: 'Complétalo en 5 minutos. Respuesta en 24 horas' },
  { icon: ThumbsUp, title: '100% Online', desc: 'Todo desde casa. Sin visitas a oficinas' },
  { icon: Umbrella, title: 'Cobertura Flexible', desc: 'Elige el monto que necesitas para proteger a tu familia' },
]

const testimonialsEn = [
  { name: 'María G.', location: 'Texas', quote: 'Super fast process. Got my policy in 2 days. Highly recommended.', stars: 5 },
  { name: 'Roberto D.', location: 'Florida', quote: 'They helped me find coverage I could afford. Everything was online.', stars: 5 },
  { name: 'Ana L.', location: 'California', quote: 'My agent was very patient explaining all the options. Excellent service.', stars: 5 },
]

const testimonialsEs = [
  { name: 'María G.', location: 'Texas', quote: 'Proceso súper rápido. En 2 días ya tenía mi póliza. Muy recomendada.', stars: 5 },
  { name: 'Roberto D.', location: 'Florida', quote: 'Me ayudaron a encontrar una cobertura que podía pagar. Todo fue online.', stars: 5 },
  { name: 'Ana L.', location: 'California', quote: 'Mi agente fue muy paciente explicándome todas las opciones. Excelente servicio.', stars: 5 },
]

export default function Template6_Simplify({ darkMode = false }) {
  const { customization, language, device } = useBuilder()
  const isMobile = device === 'mobile'
  const t = translations[language]?.templates?.simplify || {}
  const [menuOpen, setMenuOpen] = useState(false)
  const [quoteForm, setQuoteForm] = useState({ name: '', email: '', phone: '', age: '' })
  const [openFaq, setOpenFaq] = useState(null)

  const isEs = language === 'es'
  const faqs = isEs ? faqsEs : faqsEn
  const benefits = isEs ? benefitsEs : benefitsEn
  const testimonials = isEs ? testimonialsEs : testimonialsEn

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

      {/* ── STICKY NAV ─────────────────────────────── */}
      <nav className="sticky top-0 z-50 shadow-md" style={{ background: 'var(--color-primary)' }}>
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield size={22} className="text-white" />
            <span className="text-white font-bold text-lg">{customization.agencyName}</span>
          </div>
          <div className={`${isMobile ? 'hidden' : 'flex'} items-center gap-6 text-white/80 text-sm`}>
            <a href="#benefits" className="hover:text-white transition-colors">{t.nav?.benefits || 'Benefits'}</a>
            <a href="#testimonials" className="hover:text-white transition-colors">{t.nav?.testimonials || 'Testimonials'}</a>
            <a href="#faq" className="hover:text-white transition-colors">{t.nav?.questions || 'Questions'}</a>
          </div>
          <a href="#get-quote" className={`${isMobile ? 'hidden' : 'inline-flex'} items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-slate-900 shadow-md hover:-translate-y-0.5 transition-all`}
            style={{ background: 'var(--color-secondary)' }}>
            {t.nav?.getQuote || 'Get Quote'}
          </a>
          <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden px-6 pb-4 flex flex-col gap-3" style={{ background: 'var(--color-primary-dark)' }}>
            <a href="#benefits" className="text-white/80 text-sm py-2 border-b border-white/10">{t.nav?.benefits || 'Benefits'}</a>
            <a href="#testimonials" className="text-white/80 text-sm py-2 border-b border-white/10">{t.nav?.testimonials || 'Testimonials'}</a>
            <a href="#faq" className="text-white/80 text-sm py-2 border-b border-white/10">{t.nav?.questions || 'Questions'}</a>
            <a href="#get-quote" className="py-2.5 rounded-lg text-sm font-semibold text-slate-900 mt-1 text-center"
              style={{ background: 'var(--color-secondary)' }}>
              {t.nav?.getQuote || 'Get Quote'}
            </a>
          </div>
        )}
      </nav>

      {/* ── HERO WITH QUICK FORM ─────────────────── */}
      <section className="relative px-6 py-16 md:py-24 text-white overflow-hidden"
        style={{ background: `linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 60%, var(--color-primary-light) 100%)` }}>
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: 'var(--color-secondary)' }} />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className={`grid ${!isMobile && 'md:grid-cols-2'} gap-12 items-center`}>
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-5"
                style={{ background: 'var(--color-secondary)', color: 'var(--color-primary-dark)' }}>
                <Clock size={14} /> {t.hero?.badge || 'Response in 24 hours'}
              </div>
              <h1 className="text-4xl md:text-5xl font-black leading-tight mb-5">
                {t.hero?.headline || 'Protect your family today'}
              </h1>
              <p className="text-lg text-white/70 mb-8 max-w-md">
                {t.hero?.subheadline || 'Life insurance from $9/month. No medical exam. 100% online process.'}
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <CheckCircle size={16} style={{ color: 'var(--color-secondary)' }} /> {t.hero?.benefit1 || 'No commitment'}
                </div>
                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <CheckCircle size={16} style={{ color: 'var(--color-secondary)' }} /> {t.hero?.benefit2 || 'No medical exam'}
                </div>
                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <CheckCircle size={16} style={{ color: 'var(--color-secondary)' }} /> {t.hero?.benefit3 || 'Fast approval'}
                </div>
              </div>
            </div>

            {/* Quick Quote Form */}
            <div id="get-quote" className="bg-white rounded-2xl p-6 shadow-xl">
              <h3 className="font-bold text-lg mb-1 text-center" style={{ color: 'var(--color-primary)' }}>
                {t.form?.title || 'Get your free quote'}
              </h3>
              <p className="text-xs text-center mb-5" style={{ color: colors.textLight }}>
                {t.form?.subtitle || 'Takes less than 2 minutes'}
              </p>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder={t.form?.name || 'Full name'}
                  value={quoteForm.name}
                  onChange={(e) => setQuoteForm(p => ({ ...p, name: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-slate-400 transition-all"
                  style={{ background: colors.bg, borderColor: colors.border, color: colors.text }}
                />
                <input
                  type="tel"
                  placeholder={t.form?.phone || 'Phone'}
                  value={quoteForm.phone}
                  onChange={(e) => setQuoteForm(p => ({ ...p, phone: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-slate-400 transition-all"
                  style={{ background: colors.bg, borderColor: colors.border, color: colors.text }}
                />
                <input
                  type="email"
                  placeholder={t.form?.email || 'Email'}
                  value={quoteForm.email}
                  onChange={(e) => setQuoteForm(p => ({ ...p, email: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-slate-400 transition-all"
                  style={{ background: colors.bg, borderColor: colors.border, color: colors.text }}
                />
                <input
                  type="number"
                  placeholder={t.form?.age || 'Your age'}
                  value={quoteForm.age}
                  onChange={(e) => setQuoteForm(p => ({ ...p, age: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-slate-400 transition-all"
                  style={{ background: colors.bg, borderColor: colors.border, color: colors.text }}
                />
                <button className="w-full py-4 rounded-xl font-bold text-white shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  style={{ background: 'var(--color-primary)' }}>
                  {t.form?.button || 'Get Quote'} <ArrowRight size={18} />
                </button>
                <p className="text-xs text-center" style={{ color: colors.textLight }}>
                  <Lock size={12} className="inline mr-1" /> {t.form?.security || 'Your info is safe. No spam.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BENEFITS ──────────────────────────────── */}
      <section id="benefits" className="px-6 py-16" style={{ background: colors.bgAlt }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest mb-2 text-center" style={{ color: 'var(--color-secondary)' }}>
            {t.benefits?.title || 'WHY CHOOSE US?'}
          </p>
          <h2 className="text-3xl font-black text-center mb-12" style={{ color: 'var(--color-primary)' }}>
            {t.benefits?.subtitle || 'Simple, fast and secure'}
          </h2>
          <div className={`grid ${isMobile ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-4'} gap-6`}>
            {benefits.map((benefit, i) => {
              const BenefitIcon = benefit.icon
              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className="p-6 rounded-2xl border shadow-sm hover:shadow-xl transition-all text-center"
                  style={{ background: colors.card, borderColor: colors.border }}
                >
                  <div className="w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center"
                    style={{ background: 'var(--color-primary)' }}>
                    <BenefitIcon size={28} className="text-white" />
                  </div>
                  <h3 className="font-bold mb-2" style={{ color: 'var(--color-primary)' }}>{benefit.title}</h3>
                  <p className="text-sm" style={{ color: colors.textLight }}>{benefit.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── COVERAGE OPTIONS ──────────────────────── */}
      <section className="px-6 py-16" style={{ background: colors.bg }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-4" style={{ color: 'var(--color-primary)' }}>
            {t.coverage?.title || 'Choose the coverage you need'}
          </h2>
          <p className="mb-12" style={{ color: colors.textLight }}>
            {t.coverage?.subtitle || 'Flexible plans for every budget'}
          </p>
          <div className={`grid ${!isMobile && 'md:grid-cols-3'} gap-6`}>
            {[
              { title: t.coverage?.basic || 'Basic', price: '$9', period: t.coverage?.perMonth || '/month', features: ['$10,000 coverage', t.benefits?.b2title || 'No medical exam', t.benefits?.b1title || 'Fast approval'] },
              { title: t.coverage?.standard || 'Standard', price: '$29', period: t.coverage?.perMonth || '/month', popular: true, features: ['$50,000 coverage', t.benefits?.b2title || 'No medical exam', 'Cash value', 'Priority support'] },
              { title: t.coverage?.premium || 'Premium', price: '$59', period: t.coverage?.perMonth || '/month', features: ['$100,000 coverage', t.benefits?.b2title || 'No medical exam', 'Cash value buildup', 'Personalized advice'] },
            ].map((plan, i) => (
              <div key={i} className={`relative p-6 rounded-2xl border shadow-sm hover:shadow-xl transition-all ${plan.popular ? 'ring-2' : ''}`}
                style={{ background: colors.card, borderColor: plan.popular ? 'var(--color-secondary)' : colors.border, ...(plan.popular ? { ringColor: 'var(--color-secondary)' } : {}) }}>
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold text-slate-900"
                    style={{ background: 'var(--color-secondary)' }}>
                    {t.coverage?.popular || 'Most popular'}
                  </span>
                )}
                <h3 className="font-bold text-xl mb-1" style={{ color: 'var(--color-primary)' }}>{plan.title}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-black" style={{ color: 'var(--color-primary)' }}>{plan.price}</span>
                  <span className="text-sm" style={{ color: colors.textLight }}>{plan.period}</span>
                </div>
                <ul className="flex flex-col gap-2 mb-6">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <CheckCircle size={14} style={{ color: 'var(--color-secondary)' }} />
                      <span style={{ color: colors.text }}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 rounded-xl font-bold text-white transition-all"
                  style={{ background: plan.popular ? 'var(--color-primary)' : 'var(--color-bg-alt)', color: plan.popular ? 'white' : colors.text }}>
                  {t.coverage?.select || 'Select'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ───────────────────────────── */}
      <section id="testimonials" className="px-6 py-16" style={{ background: colors.bgAlt }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest mb-2 text-center" style={{ color: 'var(--color-secondary)' }}>
            {t.testimonials?.title || 'TESTIMONIALS'}
          </p>
          <h2 className="text-3xl font-black text-center mb-12" style={{ color: 'var(--color-primary)' }}>
            {t.testimonials?.subtitle || 'What our customers say'}
          </h2>
          <div className={`grid grid-cols-1 ${!isMobile && 'md:grid-cols-3'} gap-6`}>
            {testimonials.map((testimonial, i) => (
              <div key={i} className="p-6 rounded-2xl border shadow-sm"
                style={{ background: colors.card, borderColor: colors.border }}>
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: testimonial.stars }).map((_, j) => (
                    <Star key={j} size={14} fill="currentColor" style={{ color: 'var(--color-secondary)' }} />
                  ))}
                </div>
                <p className="text-sm italic leading-relaxed mb-5" style={{ color: colors.textLight }}>
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'var(--color-primary)' }}>
                    <Users size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-sm" style={{ color: 'var(--color-primary)' }}>{testimonial.name}</p>
                    <p className="text-xs" style={{ color: colors.textLight }}>{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST BADGES ───────────────────────────── */}
      <section className="px-6 py-12 text-center" style={{ background: colors.bg }}>
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { icon: Shield, label: t.trust?.rating || 'A+ Rated Insurance Company' },
              { icon: Lock, label: t.trust?.secure || '100% Secure Data' },
              { icon: ThumbsUp, label: t.trust?.clients || '+10,000 Happy Clients' },
            ].map((badge, i) => {
              const BadgeIcon = badge.icon
              return (
                <div key={i} className="flex items-center gap-2">
                  <BadgeIcon size={20} style={{ color: 'var(--color-secondary)' }} />
                  <span className="text-sm font-medium" style={{ color: colors.text }}>{badge.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────── */}
      <section id="faq" className="px-6 py-16" style={{ background: colors.bgAlt }}>
        <div className="max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest mb-2 text-center" style={{ color: 'var(--color-secondary)' }}>
            {t.faq?.title || 'HAVE QUESTIONS?'}
          </p>
          <h2 className="text-3xl font-black text-center mb-10" style={{ color: 'var(--color-primary)' }}>
            {t.faq?.subtitle || 'Frequently Asked Questions'}
          </h2>
          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-2xl overflow-hidden shadow-sm"
                style={{ background: colors.card, borderColor: colors.border, borderWidth: 1, borderStyle: 'solid' }}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-bold transition-colors"
                  style={{ color: 'var(--color-primary)' }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown size={16} className={`transition-transform duration-300 shrink-0 ${openFaq === i ? 'rotate-180' : ''}`}
                    style={{ color: colors.textLight }} />
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                      <p className="px-5 pb-5 text-sm leading-relaxed" style={{ color: colors.textLight }}>{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ────────────────────────────── */}
      <section className="px-6 py-16 text-white text-center"
        style={{ background: `linear-gradient(135deg, var(--color-primary), var(--color-primary-light))` }}>
        <div className="max-w-2xl mx-auto">
          <Heart size={44} className="mx-auto mb-4" style={{ color: 'var(--color-secondary)' }} fill="currentColor" />
          <h2 className="text-3xl md:text-4xl font-black mb-4">
            {t.cta?.title || "Don't wait to protect your family"}
          </h2>
          <p className="text-white/70 mb-8 text-lg">
            {t.cta?.subtitle || 'Get your free quote in under 2 minutes. No commitment.'}
          </p>
          <a href="#get-quote" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-slate-900 shadow-xl hover:-translate-y-0.5 transition-all"
            style={{ background: 'var(--color-secondary)' }}>
            {t.cta?.button || 'Get Quote Now'} <ArrowRight size={20} />
          </a>
          <div className="flex justify-center gap-6 mt-8 text-white/50 text-sm">
            <a href={`tel:${customization.phone}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone size={14} /> {customization.phone}
            </a>
            <a href={`mailto:${customization.email}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail size={14} /> {customization.email}
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────── */}
      <footer style={{ background: 'var(--color-primary-dark)' }}>
        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className={`flex ${isMobile ? 'flex-col text-center' : 'flex-row'} items-center justify-between gap-6`}>
            <div className="flex items-center gap-2">
              <Shield size={24} className="text-white" />
              <span className="text-white font-bold text-lg">{customization.agencyName}</span>
            </div>
            <div className="flex items-center gap-4 text-white/50 text-sm">
              <MapPin size={14} /> {customization.city}
              <span>|</span>
              <Phone size={14} /> {customization.phone}
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-white/30 text-xs">
              © {new Date().getFullYear()} {customization.agencyName}. {isEs ? 'Todos los derechos reservados.' : 'All rights reserved.'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
