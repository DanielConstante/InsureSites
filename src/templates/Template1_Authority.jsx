import { useBuilder } from '@/context/BuilderContext'
import { translations } from '@/lib/i18n'
import { Shield, Star, Phone, Mail, MapPin, CheckCircle, Menu, X, ArrowRight, ChevronRight, HeartHandshake, Briefcase, Users, FileText, Globe, Scale, Building2, DollarSign, TrendingUp, GraduationCap } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const start = performance.now()
    const step = (now) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(ease * target))
      if (progress < 1) ref.current = requestAnimationFrame(step)
    }
    ref.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(ref.current)
  }, [target])
  return count
}

function StatCard({ label, value, suffix = '' }) {
  const count = useCountUp(value)
  return (
    <div className="text-center p-4">
      <p className="text-4xl font-black" style={{ color: 'var(--color-secondary)' }}>
        {count}{suffix}
      </p>
      <p className="text-sm mt-1" style={{ color: 'var(--color-text-light)' }}>{label}</p>
    </div>
  )
}

const carriers = [
  { name: 'Transamerica', icon: Building2 },
  { name: 'American Amicable', icon: HeartHandshake },
  { name: 'Mutual of Omaha', icon: Scale },
  { name: 'F&G', icon: DollarSign },
  { name: 'Ethos', icon: Shield },
  { name: 'National Life Group', icon: TrendingUp },
]

const testimonials = [
  {
    name: 'Carlos M.',
    roleEn: 'Team', roleEs: 'Equipo',
    quoteEn: 'Since joining the team, every day is a new opportunity. There\'s a real culture of commitment, leadership, and drive to grow together.',
    quoteEs: 'Desde que me uní al equipo, cada día es una oportunidad nueva. Aquí se respira compromiso, liderazgo y ganas de superarnos juntos.',
    avatar: Users,
  },
  {
    name: 'Daniela R.',
    roleEn: 'Team', roleEs: 'Equipo',
    quoteEn: 'What I value most is the culture. It\'s not just work — it\'s a group of people who push each other to be better.',
    quoteEs: 'Lo que más valoro de Constante es la cultura. No es solo trabajo, es un grupo de personas que se impulsan mutuamente.',
    avatar: Users,
  },
  {
    name: 'Andrea P.',
    roleEn: 'Agent', roleEs: 'Agente',
    quoteEn: 'My client María finally secured her family with a $1,500 AP policy. Seeing her peace of mind as she signed was the best reminder of why I do this.',
    quoteEs: 'Mi clienta María finalmente aseguró a su familia con una póliza de $1,500 AP. Ver su tranquilidad al firmar fue el mejor recordatorio.',
    avatar: FileText,
  },
  {
    name: 'Marco T.',
    roleEn: 'Agent · Florida', roleEs: 'Agente • Florida',
    quoteEn: 'Roberto chose a $1,800 AP coverage plan for his family. My first fully organic sale — an achievement I\'ll never forget.',
    quoteEs: 'Roberto eligió un plan de cobertura de $1,800 AP para su familia. Mi primera venta completamente orgánica y un logro que nunca voy a olvidar.',
    avatar: Briefcase,
  },
]

export default function Template1_Authority({ darkMode = false }) {
  const { customization, language, device } = useBuilder()
  const isMobile = device === 'mobile'
  const t = translations[language]
  const [menuOpen, setMenuOpen] = useState(false)
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })

  const colors = {
    bg: 'var(--theme-bg)',
    bgAlt: 'var(--theme-bg-alt)',
    text: 'var(--theme-text)',
    textLight: 'var(--theme-text-light)',
    border: 'var(--theme-border)',
    card: 'var(--theme-card)',
  }

  return (
    <div className="font-sans text-base" style={{ color: colors.text, background: colors.bg }}>

      {/* ── STICKY NAV ─────────────────────────────── */}
      <nav className="sticky top-0 z-50 shadow-md" style={{ background: 'var(--color-primary)' }}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield size={22} className="text-white" />
            <span className="text-white font-bold text-lg">{customization.agencyName}</span>
          </div>
          {/* Desktop nav */}
          <div className={`${isMobile ? 'hidden' : 'flex'} items-center gap-6 text-white/80 text-sm`}>
            <a href="#services" className="hover:text-white transition-colors">{t.nav.services}</a>
            <a href="#about" className="hover:text-white transition-colors">{t.nav.about}</a>
            <a href="#testimonials" className="hover:text-white transition-colors">{language === 'es' ? 'Testimonios' : 'Testimonials'}</a>
            <a href="#contact" className="hover:text-white transition-colors">{t.nav.contact}</a>
          </div>
          <div className={`${isMobile ? 'hidden' : 'flex'} items-center gap-3`}>
            <button
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-slate-900 shadow-md hover:-translate-y-0.5 transition-all"
              style={{ background: 'var(--color-secondary)' }}
            >
              {t.nav.getQuote}
            </button>
          </div>
          {/* Mobile hamburger */}
          <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden px-6 pb-4 flex flex-col gap-3" style={{ background: 'var(--color-primary-dark)' }}>
            <a href="#services" className="text-white/80 text-sm py-2 border-b border-white/10">{t.nav.services}</a>
            <a href="#about" className="text-white/80 text-sm py-2 border-b border-white/10">{t.nav.about}</a>
            <a href="#testimonials" className="text-white/80 text-sm py-2 border-b border-white/10">{language === 'es' ? 'Testimonios' : 'Testimonials'}</a>
            <a href="#contact" className="text-white/80 text-sm py-2 border-b border-white/10">{t.nav.contact}</a>
            <button className="py-2.5 rounded-lg text-sm font-semibold text-slate-900 mt-1"
              style={{ background: 'var(--color-secondary)' }}>
              {t.nav.getQuote}
            </button>
          </div>
        )}
      </nav>

      {/* ── HERO ───────────────────────────────────── */}
      <section
        className="relative px-6 py-20 md:py-28 text-white overflow-hidden"
        style={{ background: `linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 60%, var(--color-primary-light) 100%)` }}
      >
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: 'var(--color-secondary)' }} />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: 'var(--color-primary-light)' }} />
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-secondary)' }}>
            {language === 'es' ? 'Asesoría de seguros de confianza mundial' : 'World-Class Insurance Guidance'}
          </p>
          
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-5">
            {language === 'es' ? 'Tu futuro merece certeza' : 'Your Future Deserves Certainty'}
          </h1>
          
          <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
            {language === 'es' 
              ? 'Soluciones de Seguro IUL y Oportunidades Laborales - Expertos en Seguro de Vida Universal Indexado y carreras'
              : 'IUL Insurance Solutions and Career Opportunities - Indexed Universal Life Experts'}
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <button className="px-8 py-4 rounded-xl font-bold text-slate-900 shadow-xl hover:-translate-y-0.5 transition-all flex items-center gap-2"
              style={{ background: 'var(--color-secondary)' }}>
              {language === 'es' ? 'Descubre tu cobertura' : 'Get Covered'} <ArrowRight size={18} />
            </button>
            <button className="px-8 py-4 rounded-xl font-semibold text-white border border-white/30 hover:bg-white/10 transition-all flex items-center gap-2">
              {language === 'es' ? 'Impulsa tu carrera' : 'Boost Your Career'} <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ── STATS COUNTER ──────────────────────────── */}
      <section style={{ background: colors.bgAlt }}>
        <div className={`max-w-5xl mx-auto px-6 py-12 grid ${isMobile ? 'grid-cols-1' : 'grid-cols-3 divide-x'}`} style={{ borderColor: colors.border }}>
          <div className="text-center p-4">
            <p className="text-4xl font-black" style={{ color: 'var(--color-secondary)' }}>500+</p>
            <p className="text-sm mt-1" style={{ color: colors.textLight }}>
              {language === 'es' ? 'Familias aseguradas' : 'Families Covered'}
            </p>
          </div>
          <div className="text-center p-4">
            <p className="text-4xl font-black" style={{ color: 'var(--color-secondary)' }}>1000+</p>
            <p className="text-sm mt-1" style={{ color: colors.textLight }}>
              {language === 'es' ? 'Profesionales licenciados' : 'Licensed Professionals'}
            </p>
          </div>
          <div className="text-center p-4">
            <p className="text-4xl font-black" style={{ color: 'var(--color-secondary)' }}>98%</p>
            <p className="text-sm mt-1" style={{ color: colors.textLight }}>
              {language === 'es' ? 'Índice de aprobación' : 'Approval Rating'}
            </p>
          </div>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────── */}
      <section id="services" className="px-6 py-20" style={{ background: colors.bg }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest mb-2 text-center" style={{ color: 'var(--color-secondary)' }}>
            {language === 'es' ? 'CÓMO AYUDAMOS' : 'HOW WE HELP'}
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-center mb-3" style={{ color: 'var(--color-primary)' }}>
            {language === 'es' ? 'Lo Que Ofrecemos' : 'What We Offer'}
          </h2>
          <p className="text-center mb-12 max-w-2xl mx-auto" style={{ color: colors.textLight }}>
            {language === 'es' 
              ? 'Desde estrategias de cobertura IUL personalizadas hasta carreras gratificantes, entregamos valor en cada paso'
              : 'From personalized IUL coverage strategies to rewarding careers, we deliver value at every step'}
          </p>
          
          <div className={`grid grid-cols-1 ${!isMobile && 'md:grid-cols-2'} gap-8`}>
            {/* Service 1 */}
            <motion.div
              whileHover={{ y: -4 }}
              className="p-8 rounded-2xl border shadow-sm hover:shadow-xl transition-all"
              style={{ background: colors.card, borderColor: colors.border }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: 'var(--color-primary)' }}>
                  <HeartHandshake size={24} className="text-white" />
                </div>
                <span className="text-2xl font-black" style={{ color: 'var(--color-primary)' }}>01.</span>
              </div>
              <h3 className="font-bold text-xl mb-3" style={{ color: 'var(--color-primary)' }}>
                {language === 'es' ? 'Asesoría de Seguro IUL' : 'IUL Insurance Guidance'}
              </h3>
              <p className="text-sm leading-relaxed mb-5" style={{ color: colors.textLight }}>
                {language === 'es' 
                  ? 'Trabajamos con familias e individuos para diseñar planes de cobertura IUL que brinden confianza, estabilidad y tranquilidad duradera.'
                  : 'We work with families and individuals to design IUL coverage plans that provide confidence, stability, and lasting peace of mind.'}
              </p>
              <button className="flex items-center gap-1 text-sm font-semibold hover:gap-2 transition-all"
                style={{ color: 'var(--color-secondary)' }}>
                {language === 'es' ? 'Ver detalles' : 'View details'} <ChevronRight size={16} />
              </button>
            </motion.div>

            {/* Service 2 */}
            <motion.div
              whileHover={{ y: -4 }}
              className="p-8 rounded-2xl border shadow-sm hover:shadow-xl transition-all"
              style={{ background: colors.card, borderColor: colors.border }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: 'var(--color-primary)' }}>
                  <GraduationCap size={24} className="text-white" />
                </div>
                <span className="text-2xl font-black" style={{ color: 'var(--color-primary)' }}>02.</span>
              </div>
              <h3 className="font-bold text-xl mb-3" style={{ color: 'var(--color-primary)' }}>
                {language === 'es' ? 'Trayectorias Profesionales' : 'Career Paths'}
              </h3>
              <p className="text-sm leading-relaxed mb-5" style={{ color: colors.textLight }}>
                {language === 'es' 
                  ? 'Abrimos puertas para profesionales motivados listos para prosperar en el campo de seguros mediante mentoría, capacitación y crecimiento estructurado.'
                  : 'We open doors for motivated professionals ready to thrive in the insurance field through mentorship, training, and structured growth.'}
              </p>
              <button className="flex items-center gap-1 text-sm font-semibold hover:gap-2 transition-all"
                style={{ color: 'var(--color-secondary)' }}>
                {language === 'es' ? 'Ver detalles' : 'View details'} <ChevronRight size={16} />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── ABOUT / WHY CHOOSE US ─────────────────── */}
      <section id="about" className="px-6 py-20 text-white"
        style={{ background: `linear-gradient(135deg, var(--color-primary), var(--color-primary-light))` }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--color-secondary)' }}>
            {language === 'es' ? 'QUIÉNES SOMOS' : 'WHO WE ARE'}
          </p>
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            {language === 'es' ? '¿Por qué elegir' : 'Why Choose'} {customization.agencyName}?
          </h2>
          <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
            {language === 'es' 
              ? 'Fundados en dedicación y resultados. Fue fundado con una misión clara: ofrecer asesoría de seguros honesta y experta que pongaa los clientes y sus familias en el centro de cada decisión.'
              : 'Founded on dedication and results. Founded with a clear mission: to provide honest, expert insurance guidance that puts clients and their families at the center of every decision.'}
          </p>
          
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-10 border border-white/20">
            <p className="text-lg italic leading-relaxed">
              "{language === 'es' 
                ? 'No dejamos el mañana al azar. Te equipamos con el plan correcto hoy para que enfrentes el futuro con seguridad.'
                : 'We don\'t leave tomorrow to chance. We equip you with the right plan today so you can face the future with confidence.'}"
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-4 rounded-xl font-bold text-slate-900 shadow-xl hover:-translate-y-0.5 transition-all flex items-center gap-2"
              style={{ background: 'var(--color-secondary)' }}>
              {language === 'es' ? 'Descubre tu cobertura' : 'Get Covered'} <ArrowRight size={18} />
            </button>
            <button className="px-8 py-4 rounded-xl font-semibold text-white border border-white/30 hover:bg-white/10 transition-all flex items-center gap-2">
              {language === 'es' ? 'Impulsa tu carrera' : 'Boost Your Career'} <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ── CARRIER LOGOS ──────────────────────────── */}
      <section className="px-6 py-16 border-t" style={{ background: colors.bgAlt, borderColor: colors.border }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-sm font-semibold mb-8" style={{ color: colors.textLight }}>
            {language === 'es' ? 'Nuestros socios aseguradores de confianza' : 'Our trusted insurance partners'}
          </p>
          <div className={`grid ${isMobile ? 'grid-cols-2' : 'grid-cols-3 md:grid-cols-6'} gap-4`}>
            {['Transamerica', 'American Amicable', 'Mutual of Omaha', 'F&G', 'Ethos', 'National Life Group'].map((carrier, i) => {
              const IconComponent = carriers[i]?.icon || Building2
              return (
                <div
                  key={i}
                  className="flex flex-col items-center justify-center gap-2 py-4 px-3 rounded-xl border shadow-sm hover:shadow-md transition-all"
                  style={{ background: colors.card, borderColor: colors.border }}
                >
                  <IconComponent size={28} style={{ color: colors.textLight }} />
                  <span className="text-xs font-semibold text-center leading-tight" style={{ color: colors.textLight }}>
                    {carrier}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ───────────────────────────── */}
      <section id="testimonials" className="px-6 py-20" style={{ background: colors.bg }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest mb-2 text-center" style={{ color: 'var(--color-secondary)' }}>
            {language === 'es' ? 'HISTORIAS DE ÉXITO' : 'SUCCESS STORIES'}
          </p>
          <h2 className="text-3xl font-black text-center mb-12" style={{ color: 'var(--color-primary)' }}>
            {language === 'es' ? 'Escucha a nuestra comunidad' : 'Hear from our community'}
          </h2>
          <div className={`grid grid-cols-1 ${!isMobile && 'md:grid-cols-2'} gap-6`}>
            {testimonials.map((review, i) => {
              const AvatarIcon = review.avatar
              return (
                <div key={i} className="p-6 rounded-2xl border shadow-sm flex flex-col gap-4" style={{ background: colors.card, borderColor: colors.border }}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: colors.bgAlt }}>
                      <AvatarIcon size={24} style={{ color: 'var(--color-primary)' }} />
                    </div>
                    <div>
                      <p className="font-bold text-lg" style={{ color: 'var(--color-primary)' }}>{review.name}</p>
                      <p className="text-xs" style={{ color: colors.textLight }}>{language === 'es' ? review.roleEs : review.roleEn}</p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed italic" style={{ color: colors.textLight }}>"{language === 'es' ? review.quoteEs : review.quoteEn}"</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CONTACT SECTION ────────────────────────── */}
      <section id="contact" className="px-6 py-20" style={{ background: colors.bgAlt }}>
        <div className="max-w-5xl mx-auto">
          <div className={`grid grid-cols-1 ${!isMobile && 'md:grid-cols-2'} gap-12`}>
            {/* Contact Info */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--color-secondary)' }}>
                {language === 'es' ? 'Ponte en Contacto' : 'Get In Touch'}
              </p>
              <h2 className="text-3xl font-black mb-6" style={{ color: 'var(--color-primary)' }}>
                {language === 'es' ? 'Nos encantaría saber de ti' : 'We\'d love to hear from you'}
              </h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <MapPin size={18} style={{ color: 'var(--color-secondary)' }} />
                  <span style={{ color: colors.text }}>{customization.city || 'Aubrey, TX 76227'}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} style={{ color: 'var(--color-secondary)' }} />
                  <a href={`tel:${customization.phone}`} style={{ color: colors.text }}>{customization.phone}</a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} style={{ color: 'var(--color-secondary)' }} />
                  <a href={`mailto:${customization.email}`} style={{ color: colors.text }}>{customization.email}</a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-2xl p-6 shadow-sm border" style={{ background: colors.card, borderColor: colors.border }}>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder={language === 'es' ? 'Nombre completo' : 'Full name'}
                  value={contactForm.name}
                  onChange={(e) => setContactForm(p => ({ ...p, name: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-slate-400 transition-all"
                  style={{ background: colors.bg, borderColor: colors.border, color: colors.text }}
                />
                <input
                  type="email"
                  placeholder={language === 'es' ? 'Correo electrónico' : 'Email'}
                  value={contactForm.email}
                  onChange={(e) => setContactForm(p => ({ ...p, email: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-slate-400 transition-all"
                  style={{ background: colors.bg, borderColor: colors.border, color: colors.text }}
                />
                <input
                  type="tel"
                  placeholder={language === 'es' ? 'Teléfono' : 'Phone'}
                  value={contactForm.phone}
                  onChange={(e) => setContactForm(p => ({ ...p, phone: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-slate-400 transition-all"
                  style={{ background: colors.bg, borderColor: colors.border, color: colors.text }}
                />
                <select
                  value={contactForm.subject}
                  onChange={(e) => setContactForm(p => ({ ...p, subject: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-slate-400 transition-all"
                  style={{ background: colors.bg, borderColor: colors.border, color: colors.text }}
                >
                  <option value="">{language === 'es' ? 'Elige una opción...' : 'Choose a topic...'}</option>
                  <option value="coverage">{language === 'es' ? 'Seguro IUL' : 'IUL Coverage'}</option>
                  <option value="career">{language === 'es' ? 'Carrera' : 'Career'}</option>
                  <option value="other">{language === 'es' ? 'Otro' : 'Other'}</option>
                </select>
                <textarea
                  placeholder={language === 'es' ? 'Mensaje' : 'Message'}
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => setContactForm(p => ({ ...p, message: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-slate-400 transition-all resize-none"
                  style={{ background: colors.bg, borderColor: colors.border, color: colors.text }}
                />
                <button 
                  className="w-full py-4 rounded-xl font-bold text-white shadow-lg hover:-translate-y-0.5 transition-all"
                  style={{ background: 'var(--color-primary)' }}
                >
                  {language === 'es' ? 'Enviar consulta' : 'Send Inquiry'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────── */}
      <footer style={{ background: 'var(--color-primary-dark)' }}>
        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className={`grid grid-cols-1 ${!isMobile && 'md:grid-cols-4'} gap-8 mb-8`}>
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Shield size={24} className="text-white" />
                <span className="text-white font-bold text-lg">{customization.agencyName}</span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed max-w-sm">
                {language === 'es' ? 'Asesoría de seguros de confianza mundial' : 'World-class insurance guidance you can trust.'}
              </p>
            </div>
            
            {/* Links */}
            <div>
              <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">
                {language === 'es' ? 'Soluciones' : 'Solutions'}
              </p>
              <div className="flex flex-col gap-2 text-sm">
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  {language === 'es' ? 'Asesoría de Seguro IUL' : 'IUL Insurance'}
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  {language === 'es' ? 'Trayectorias Profesionales' : 'Careers'}
                </a>
              </div>
            </div>
            
            <div>
              <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">
                {language === 'es' ? 'Legal' : 'Legal'}
              </p>
              <div className="flex flex-col gap-2 text-sm">
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  {language === 'es' ? 'Términos de Servicio' : 'Terms of Service'}
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  {language === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 text-center">
            <p className="text-white/40 text-xs">
              © {new Date().getFullYear()} {customization.agencyName}. {language === 'es' ? 'Todos los derechos reservados.' : 'All rights reserved.'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
