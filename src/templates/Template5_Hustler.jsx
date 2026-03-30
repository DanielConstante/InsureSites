import { useBuilder } from '@/context/BuilderContext'
import { translations } from '@/lib/i18n'
import { Zap, DollarSign, BookOpen, TrendingUp, CheckCircle, ArrowRight, Phone, Mail, ChevronDown, Star, Users, FileText, Award, Rocket, Target, User, Briefcase } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const stepsEn = [
  { num: '01', title: 'Apply', desc: 'Submit your free application in under 5 minutes. No experience needed.', icon: FileText },
  { num: '02', title: 'Get Licensed', desc: 'We guide you through the full state licensing process step by step.', icon: Award },
  { num: '03', title: 'Start Selling', desc: 'Get immediate access to leads, scripts, and daily coaching calls.', icon: DollarSign },
  { num: '04', title: 'Scale Up', desc: 'Build and lead your own team. Earn overrides on everyone below you.', icon: Target },
]

const stepsEs = [
  { num: '01', title: 'Aplica', desc: 'Envía tu solicitud gratis en menos de 5 minutos. No se necesita experiencia.', icon: FileText },
  { num: '02', title: 'Obtén Licencia', desc: 'Te guiamos a través del proceso de licencia estatal completo paso a paso.', icon: Award },
  { num: '03', title: 'Comienza a Vender', desc: 'Obtén acceso inmediato a leads, guiones y llamadas de coaching diarias.', icon: DollarSign },
  { num: '04', title: 'Escala', desc: 'Construye y lidera tu propio equipo. Gana overrides de todos los debajo de ti.', icon: Target },
]

const faqsEn = [
  { q: 'Do I need prior insurance experience?', a: 'Zero experience required. We have a proven system that takes brand-new agents from zero to their first sale in under 30 days.' },
  { q: 'How much can I realistically earn?', a: 'New agents average $60K–$120K in their first year. Top earners make $300K+. Income depends entirely on effort and activity.' },
  { q: '1099 or W2 employee?', a: 'You are an independent contractor (1099). This means full schedule flexibility, no income cap, and you own your book of business.' },
  { q: 'How do leads work?', a: 'We provide exclusive, pre-qualified internet leads. We also train you to generate your own organic leads through social media and referrals.' },
  { q: 'What products will I sell?', a: 'Primarily life insurance (IUL, term, whole life) and Medicare plans. The combination gives you year-round earning opportunities.' },
]

const faqsEs = [
  { q: '¿Necesito experiencia previa en seguros?', a: 'No se requiere experiencia. Tenemos un sistema probado que lleva a agentes nuevos de cero a su primera venta en menos de 30 días.' },
  { q: '¿Cuánto puedo ganar realista?', a: 'Los agentes nuevos promedian $60K-$120K en su primer año. Los mejores ganan $300K+. El ingreso depende enteramente del esfuerzo y actividad.' },
  { q: '¿1099 o empleado W2?', a: 'Eres un contratista independiente (1099). Esto significa flexibilidad de horario, sin tope de ingreso y posees tu cartera de clientes.' },
  { q: '¿Cómo funcionan los leads?', a: 'Proveemos leads de internet exclusivos y pre-calificados. También te entrenamos para generar tus propios leads orgánicos a través de redes y referidos.' },
  { q: '¿Qué productos venderé?', a: 'Principalmente seguro de vida (IUL, término, vida entera) y planes de Medicare. La combinación te da oportunidades de ingreso todo el año.' },
]

export default function Template5_Hustler({ darkMode = false }) {
  const { customization, language, device } = useBuilder()
  const isMobile = device === 'mobile'
  const t = translations[language]?.templates?.hustler || {}
  const isEs = language === 'es'
  const steps = isEs ? stepsEs : stepsEn
  const faqs = isEs ? faqsEs : faqsEn
  const [form, setForm] = useState({ name: '', phone: '', email: '' })
  const [openFaq, setOpenFaq] = useState(null)

  const colors = {
    bg: 'var(--theme-bg)',
    bgAlt: 'var(--theme-bg-alt)',
    text: 'var(--theme-text)',
    textLight: 'var(--theme-text-light)',
    border: 'var(--theme-border)',
    card: 'var(--theme-card)',
  }

  return (
    <div className="font-sans" style={{ color: colors.text, background: colors.bg, minHeight: '100vh' }}>

      {/* ── HIGH-ENERGY NAV ────────────────────────── */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 text-white shadow-lg"
        style={{ background: 'var(--color-primary-dark)' }}>
        <div className="flex items-center gap-2">
          <Zap size={22} fill="currentColor" style={{ color: 'var(--color-secondary)' }} />
          <span className="font-black text-xl">{customization.agencyName}</span>
          <span className="ml-2 px-2.5 py-0.5 rounded-full text-xs font-black text-slate-900 animate-pulse"
            style={{ background: 'var(--color-secondary)' }}>
            {isEs ? 'SE BUSCA' : 'NOW HIRING'}
          </span>
        </div>
        <div className={`${isMobile ? 'hidden' : 'flex'} items-center gap-5 text-white/60 text-sm`}>
          {[t.nav?.opportunity || 'Opportunity', t.nav?.earnings || 'Earnings', t.nav?.training || 'Training', t.nav?.apply || 'Apply'].map((item) => (
            <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
          ))}
        </div>
        <a href={`tel:${customization.phone}`}
          className="flex items-center gap-2 text-sm font-bold hover:text-white transition-colors"
          style={{ color: 'var(--color-secondary)' }}>
          <Phone size={15} /> {customization.phone}
        </a>
      </nav>

      {/* ── HERO ───────────────────────────────────── */}
      <section className="px-6 py-24 text-white relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%)` }}>
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: 'var(--color-secondary)' }} />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="flex items-center gap-2 mb-5">
            <Zap size={16} style={{ color: 'var(--color-secondary)' }} />
            <span className="text-sm font-black tracking-wide uppercase" style={{ color: 'var(--color-secondary)' }}>
              {t.hero?.badge || 'Career Opportunity · Limited Spots Available'}
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black leading-tight mb-5">{customization.headline}</h1>
          <p className="text-xl text-white/70 mb-10 max-w-2xl">{customization.subheadline}</p>

          {/* Stats grid */}
          <div className={`grid ${isMobile ? 'grid-cols-2' : 'grid-cols-4'} gap-4 mb-10`}>
            {[
              { labelEn: 'Avg First Year Income', labelEs: 'Ingreso Promedio Primer Año', value: '$85K' },
              { labelEn: 'Top Agent Earners', labelEs: 'Mejores Agentes', value: '$300K+' },
              { labelEn: 'Agents Successfully Placed', labelEs: 'Agentes Colocados', value: '500+' },
              { labelEn: 'Commission Rate', labelEs: 'Tasa de Comisión', value: '80–120%' },
            ].map((stat) => (
              <div key={stat.labelEn} className="rounded-2xl p-5 text-center border border-white/20 bg-white/10 backdrop-blur">
                <p className="text-3xl font-black mb-1" style={{ color: 'var(--color-secondary)' }}>{stat.value}</p>
                <p className="text-xs text-white/60">{isEs ? stat.labelEs : stat.labelEn}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <button className="flex items-center gap-2.5 px-8 py-4 rounded-xl font-black text-slate-900 shadow-2xl hover:-translate-y-1 transition-all text-lg"
              style={{ background: `linear-gradient(135deg, var(--color-secondary), var(--color-secondary-light))` }}>
              {isEs ? 'Aplica Ahora — Es Gratis' : 'Apply Now — It\'s Free'} <ArrowRight size={20} />
            </button>
            <a href={`tel:${customization.phone}`}
              className="flex items-center gap-2.5 px-8 py-4 rounded-xl font-bold text-white border-2 border-white/20 hover:bg-white/10 transition-all text-lg">
              <Phone size={20} /> {isEs ? 'Llamar ' : 'Call '}{customization.phone}
            </a>
          </div>
        </div>
      </section>

      {/* ── BENEFITS SECTION ───────────────────────── */}
      <section className="px-6 py-20" style={{ background: 'var(--color-bg-alt)' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-3" style={{ color: 'var(--color-primary)' }}>
            {t.benefits?.title || 'Why Join Our Team'}
          </h2>
          <p className="text-center mb-12" style={{ color: 'var(--color-text-light)' }}>
            {isEs ? 'Todo lo que necesitas para construir una carrera de 6 cifras' : 'Everything you need to build a 6-figure career'}
          </p>
          <div className={`grid grid-cols-1 ${!isMobile && 'md:grid-cols-3'} gap-6`}>
            {[
              {
                icon: DollarSign, titleEn: 'Top Commissions', titleEs: 'Máximas Comisiones', gradient: 'from-green-600 to-emerald-800',
                descEn: 'Earn 80–120% commission on every policy. No cap on income. Same-day direct deposit.',
                descEs: 'Gana comisión del 80-120% en cada póliza. Sin límite de ingreso. Depósito directo el mismo día.',
                itemsEn: ['Same-day direct deposit', 'Unlimited income potential', 'Residual + renewal commissions', 'Monthly bonus opportunities'],
                itemsEs: ['Depósito directo el mismo día', 'Potencial de ingreso ilimitado', 'Comisiones residuales y de renovación', 'Oportunidades de bono mensual'],
              },
              {
                icon: TrendingUp, titleEn: 'Exclusive Leads', titleEs: 'Leads Exclusivos', gradient: 'from-blue-600 to-blue-900',
                descEn: 'Never cold call strangers again. We provide warm, pre-qualified leads ready to buy.',
                descEs: 'Nunca más llamadas en frío. Proveemos leads cálidos y pre-calificados listos para comprar.',
                itemsEn: ['Internet leads provided', 'Social media training', 'Referral system built-in', 'Own your client book'],
                itemsEs: ['Leads de internet provistos', 'Entrenamiento en redes sociales', 'Sistema de referidos integrado', 'Posees tu cartera de clientes'],
              },
              {
                icon: BookOpen, titleEn: 'World-Class Training', titleEs: 'Entrenamiento de Primer Nivel', gradient: 'from-purple-600 to-purple-900',
                descEn: 'Our proven system takes new agents from zero to their first policy in under 30 days.',
                descEs: 'Nuestro sistema probado lleva a nuevos agentes de cero a su primera póliza en menos de 30 días.',
                itemsEn: ['1-on-1 mentorship', 'Daily team calls', 'Proven sales scripts', 'Live ride-along training'],
                itemsEs: ['Mentoría 1 a 1', 'Llamadas de equipo diarias', 'Guiones de ventas probados', 'Entrenamiento en vivo'],
              },
            ].map(({ icon: Icon, titleEn, titleEs, gradient, descEn, descEs, itemsEn, itemsEs }, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all" style={{ background: colors.card, borderColor: colors.border }}
              >
                <div className={`bg-gradient-to-br ${gradient} p-5 flex items-center gap-3`}>
                  <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center">
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-black text-lg text-white">{isEs ? titleEs : titleEn}</h3>
                </div>
                <div className="p-6">
                  <p className="text-sm mb-5 leading-relaxed" style={{ color: 'var(--color-text-light)' }}>{isEs ? descEs : descEn}</p>
                  <ul className="flex flex-col gap-2.5">
                    {(isEs ? itemsEs : itemsEn).map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <CheckCircle size={15} className="text-green-500 shrink-0" />
                        <span style={{ color: 'var(--color-text)' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAREER TIMELINE ────────────────────────── */}
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-3" style={{ color: 'var(--color-primary)' }}>
            {t.steps?.title || 'Your Path to a 6-Figure Career'}
          </h2>
          <p className="text-center mb-14" style={{ color: 'var(--color-text-light)' }}>
            {isEs ? 'La mayoría de los agentes hacen su primera venta en 30 días' : 'Most agents make their first sale within 30 days'}
          </p>
          <div className={`grid grid-cols-1 ${!isMobile && 'md:grid-cols-4'} gap-6 relative`}>
            {steps.map((step, i) => {
              const StepIcon = step.icon
              return (
              <div key={i} className="text-center relative">
                <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center font-black text-xl text-slate-900 shadow-lg"
                  style={{ background: `linear-gradient(135deg, var(--color-secondary), var(--color-secondary-light))` }}>
                  {step.num}
                </div>
                <h3 className="font-black text-xl mb-2" style={{ color: 'var(--color-primary)' }}>{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>{step.desc}</p>
                {i < steps.length - 1 && (
                  <ArrowRight size={20} className="absolute top-10 -right-4 hidden md:block"
                    style={{ color: 'var(--color-secondary)' }} />
                )}
              </div>
            )})}
          </div>
        </div>
      </section>

      {/* ── SUCCESS STORIES ────────────────────────── */}
      <section className="px-6 py-20" style={{ background: 'var(--color-bg-alt)' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-3" style={{ color: 'var(--color-primary)' }}>
            {isEs ? 'Historias Reales de Éxito de Agentes' : 'Real Agent Success Stories'}
          </h2>
          <p className="text-center mb-12" style={{ color: 'var(--color-text-light)' }}>
            {isEs ? 'Transformaciones de carrera que ocurrieron en meses, no en años' : 'Career transformations that happened in months, not years'}
          </p>
          <div className={`grid grid-cols-1 ${!isMobile && 'md:grid-cols-2'} gap-6`}>
            {[
              {
                name: 'Marcus J.', prevEn: 'Former teacher · $48K/yr', prevEs: 'Ex maestro · $48K/año', nowEn: '$142K in year 1', nowEs: '$142K en el primer año', avatar: User,
                quoteEn: 'I had zero sales experience and was skeptical. Within 8 months I replaced my teaching salary twice over. The training system is unlike anything I\'ve seen.',
                quoteEs: 'No tenía experiencia en ventas y era escéptico. En 8 meses reemplacé mi salario de maestro dos veces. El sistema de entrenamiento es único.',
                stars: 5,
              },
              {
                name: 'Angela S.', prevEn: 'Stay-at-home mom', prevEs: 'Mamá en casa', nowEn: '$95K in 8 months, part-time', nowEs: '$95K en 8 meses, medio tiempo', avatar: User,
                quoteEn: 'I work my own hours from home while my kids are in school. Life has completely transformed for my family. I wish I found this 5 years earlier.',
                quoteEs: 'Trabajo mis propios horarios desde casa mientras mis hijos están en la escuela. La vida ha cambiado por completo para mi familia.',
                stars: 5,
              },
              {
                name: 'David T.', prevEn: 'Car salesman · $52K/yr', prevEs: 'Vendedor de autos · $52K/año', nowEn: '$180K in year 2', nowEs: '$180K en el segundo año', avatar: User,
                quoteEn: 'Sales skills transferred perfectly. The difference is I own my time and my income is limitless. Best career move I ever made.',
                quoteEs: 'Las habilidades de ventas se transfirieron perfectamente. La diferencia es que ahora soy dueño de mi tiempo y mi ingreso es ilimitado.',
                stars: 5,
              },
              {
                name: 'Rosa M.', prevEn: 'Restaurant manager', prevEs: 'Gerente de restaurante', nowEn: '$75K in first 6 months', nowEs: '$75K en los primeros 6 meses', avatar: User,
                quoteEn: 'I was nervous about the commission structure. But with the leads and training they provided, I hit $75K in my first 6 months working part-time.',
                quoteEs: 'Estaba nerviosa por la estructura de comisiones. Pero con los leads y el entrenamiento, llegué a $75K en mis primeros 6 meses trabajando medio tiempo.',
                stars: 5,
              },
            ].map((story, i) => {
              const AvatarIcon = story.avatar
              return (
              <div key={i} className="rounded-2xl p-6 shadow-sm" style={{ background: colors.card, borderColor: colors.border }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'var(--color-bg-alt)' }}>
                    <AvatarIcon size={24} style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <div>
                    <p className="font-black text-lg" style={{ color: 'var(--color-primary)' }}>{story.name}</p>
                    <p className="text-xs line-through" style={{ color: 'var(--color-text-light)' }}>{isEs ? story.prevEs : story.prevEn}</p>
                    <p className="text-sm font-bold text-green-600">✓ {isEs ? story.nowEs : story.nowEn}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {Array.from({ length: story.stars }).map((_, j) => (
                      <Star key={j} size={13} fill="currentColor" style={{ color: 'var(--color-secondary)' }} />
                    ))}
                  </div>
                </div>
                <p className="text-sm italic leading-relaxed" style={{ color: 'var(--color-text-light)' }}>"{isEs ? story.quoteEs : story.quoteEn}"</p>
              </div>
            )})}
          </div>
        </div>
      </section>

      {/* ── FAQ ACCORDION ──────────────────────────── */}
      <section className="px-6 py-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-10" style={{ color: 'var(--color-primary)' }}>
            {isEs ? 'Preguntas Comunes' : 'Common Questions'}
          </h2>
          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-2xl overflow-hidden shadow-sm" style={{ background: colors.card, borderColor: colors.border }}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-bold hover:bg-slate-50 transition-colors"
                  style={{ color: 'var(--color-primary)' }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown size={16} className={`transition-transform duration-300 text-slate-400 shrink-0 ${openFaq === i ? 'rotate-180' : ''}`} />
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

      {/* ── APPLICATION CTA ────────────────────────── */}
      <section className="px-6 py-24 text-white text-center relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, var(--color-primary-dark), var(--color-primary))` }}>
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl opacity-15"
          style={{ background: 'var(--color-secondary)' }} />
        <div className="relative z-10 max-w-lg mx-auto">
          <div className="flex items-center justify-center gap-2 mb-5">
            <Users size={18} style={{ color: 'var(--color-secondary)' }} />
            <span className="text-sm font-bold" style={{ color: 'var(--color-secondary)' }}>
              {isEs ? '500+ agentes colocados en todo el país' : '500+ agents placed nationwide'}
            </span>
          </div>
          <Zap size={44} className="mx-auto mb-4" style={{ color: 'var(--color-secondary)' }} fill="currentColor" />
          <h2 className="text-4xl md:text-5xl font-black mb-4">{isEs ? '¿Listo para Cambiar Tu Vida?' : 'Ready to Change Your Life?'}</h2>
          <p className="text-white/70 mb-10 text-lg">
            {isEs ? <>Solo <span className="font-black" style={{ color: 'var(--color-secondary)' }}>5 cupos de agente</span> disponibles este mes. Aplica ahora — es 100% gratis.</> : <>Only <span className="font-black" style={{ color: 'var(--color-secondary)' }}>5 agent spots</span> available this month. Apply now — it's 100% free.</>}
          </p>

          <div className="flex flex-col gap-3 mb-6">
            {[
              { key: 'name', labelEn: 'Full Name', labelEs: 'Nombre Completo', placeholderEn: 'Your name', placeholderEs: 'Tu nombre', type: 'text' },
              { key: 'phone', labelEn: 'Phone Number', labelEs: 'Número de Teléfono', placeholderEn: '(555) 123-4567', placeholderEs: '(555) 123-4567', type: 'tel' },
              { key: 'email', labelEn: 'Email', labelEs: 'Correo Electrónico', placeholderEn: 'you@email.com', placeholderEs: 'tu@email.com', type: 'email' },
            ].map((field) => (
              <input
                key={field.key}
                type={field.type}
                placeholder={isEs ? field.placeholderEs : field.placeholderEn}
                value={form[field.key]}
                onChange={(e) => setForm((p) => ({ ...p, [field.key]: e.target.value }))}
                className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-white/40 transition-all"
              />
            ))}
            <button className="w-full py-5 rounded-xl font-black text-slate-900 shadow-2xl hover:-translate-y-0.5 transition-all text-lg"
              style={{ background: `linear-gradient(135deg, var(--color-secondary), var(--color-secondary-light))` }}>
              {isEs ? 'Aplica Ahora — 100% Gratis' : 'Apply Now — 100% Free'} <ArrowRight size={20} className="inline ml-2" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-white/50 text-sm">
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-green-400" /> {isEs ? 'Sin experiencia necesaria' : 'No experience needed'}</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-green-400" /> {isEs ? 'Trabaja desde cualquier lugar' : 'Work from anywhere'}</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-green-400" /> {isEs ? 'Ingreso ilimitado' : 'Unlimited income'}</span>
          </div>

          <div className="flex justify-center gap-6 mt-6 text-white/50 text-sm">
            <a href={`tel:${customization.phone}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone size={14} /> {customization.phone}
            </a>
            <a href={`mailto:${customization.email}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail size={14} /> {customization.email}
            </a>
          </div>
        </div>
      </section>

      <footer className="px-6 py-8 text-center text-xs" style={{ background: '#050505', color: 'rgba(255,255,255,0.3)' }}>
        <p className="mb-1">{customization.agencyName} · {isEs ? 'Licencia #' : 'License #'}{customization.license} · {customization.city}</p>
        <p>© {new Date().getFullYear()} {isEs ? 'Todos los derechos reservados. Oportunidad como contratista independiente (1099). Resultados no garantizados.' : 'All rights reserved. Independent contractor (1099) opportunity. Results not guaranteed.'}</p>
      </footer>
    </div>
  )
}
