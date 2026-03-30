import { motion } from 'framer-motion'
import { Shield, ArrowRight, Check, Globe, Moon, Sun, MousePointer, Palette, Send, Eye } from 'lucide-react'
import { useBuilder } from '@/context/BuilderContext'
import { translations } from '@/lib/i18n'

const templatesData = [
  {
    id: 'authority',
    nameKey: 'templates.authority.name',
    tagKey: 'templates.authority.tag',
    tagColor: '#3b82f6',
    bestForKey: 'templates.authority.bestFor',
    descKey: 'templates.authority.desc',
  },
  {
    id: 'climber',
    nameKey: 'templates.climber.name',
    tagKey: 'templates.climber.tag',
    tagColor: '#ef4444',
    bestForKey: 'templates.climber.bestFor',
    descKey: 'templates.climber.desc',
  },
  {
    id: 'educator',
    nameKey: 'templates.educator.name',
    tagKey: 'templates.educator.tag',
    tagColor: '#8b5cf6',
    bestForKey: 'templates.educator.bestFor',
    descKey: 'templates.educator.desc',
  },
  {
    id: 'community',
    nameKey: 'templates.community.name',
    tagKey: 'templates.community.tag',
    tagColor: '#10b981',
    bestForKey: 'templates.community.bestFor',
    descKey: 'templates.community.desc',
  },
  {
    id: 'hustler',
    nameKey: 'templates.hustler.name',
    tagKey: 'templates.hustler.tag',
    tagColor: '#0ea5e9',
    bestForKey: 'templates.hustler.bestFor',
    descKey: 'templates.hustler.desc',
  },
  {
    id: 'simplify',
    nameKey: 'templates.simplify.name',
    tagKey: 'templates.simplify.tag',
    tagColor: '#06b6d4',
    bestForKey: 'templates.simplify.bestFor',
    descKey: 'templates.simplify.desc',
  },
]

export default function LandingPage({ onSelectTemplate, onOpenTemplateSelector }) {
  const { language, setLanguage, darkMode, setDarkMode } = useBuilder()
  const tt = translations[language]
  const isEs = language === 'es'

  const getT = (key) => {
    const keys = key.split('.')
    let value = tt
    for (const k of keys) value = value?.[k]
    return value || key
  }

  const howItWorks = isEs
    ? [
        {
          icon: MousePointer,
          step: '01',
          title: 'Elige Tu Plantilla',
          desc: 'Explora 6 diseños profesionales de sitios web de seguros. Cada uno está optimizado para un objetivo específico — crecimiento, reclutamiento, educación y más.',
          color: '#3b82f6',
        },
        {
          icon: Palette,
          step: '02',
          title: 'Elige Tus Colores',
          desc: 'Selecciona la paleta de colores que represente tu marca. Ve cómo cambia el diseño en tiempo real para asegurarte que se adapte a tu identidad.',
          color: '#c9a227',
        },
        {
          icon: Eye,
          step: '03',
          title: 'Previsualiza y Personaliza',
          desc: 'Usa el panel de personalización para ver cómo quedará tu sitio con tu nombre, logo, teléfono y servicios. Todo en vista previa en vivo.',
          color: '#8b5cf6',
        },
        {
          icon: Send,
          step: '04',
          title: 'Solicita Tu Sitio',
          desc: 'Cuando estés listo, haz clic en "Solicitar Mi Sitio". Llena tu información y nosotros construimos y entregamos tu sitio web profesional.',
          color: '#10b981',
        },
      ]
    : [
        {
          icon: MousePointer,
          step: '01',
          title: 'Choose Your Template',
          desc: 'Browse 6 professionally designed insurance website layouts. Each is optimized for a specific goal — growth, recruitment, education, and more.',
          color: '#3b82f6',
        },
        {
          icon: Palette,
          step: '02',
          title: 'Pick Your Colors',
          desc: 'Select the color palette that represents your brand. Watch the design update in real time to make sure it fits your identity.',
          color: '#c9a227',
        },
        {
          icon: Eye,
          step: '03',
          title: 'Preview & Customize',
          desc: 'Use the customization panel to see your site with your name, phone, and services filled in. Everything updates live as you type.',
          color: '#8b5cf6',
        },
        {
          icon: Send,
          step: '04',
          title: 'Place Your Order',
          desc: 'When you\'re happy with your selection, click "Place My Order". Fill in your details and we build and deliver your professional website.',
          color: '#10b981',
        },
      ]

  const features = isEs
    ? ['Sin sitio web = clientes perdidos', 'Credibilidad instantánea', 'Más leads. Más cierres.', 'Lo construimos por ti']
    : ['No website = lost clients', 'Instant credibility', 'More leads. More closes.', 'We build it for you']

  return (
    <div className="min-h-screen" style={{ background: darkMode ? '#0a0f1e' : '#f8fafc', color: darkMode ? 'white' : '#1e293b', fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* ── NAVBAR ─────────────────────────────────── */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 border-b"
        style={{ background: darkMode ? 'rgba(10,15,30,0.95)' : 'rgba(255,255,255,0.95)', backdropFilter: 'blur(16px)', borderColor: darkMode ? 'rgba(255,255,255,0.1)' : '#e2e8f0' }}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #c9a227, #f0c842)' }}>
            <Shield size={18} className="text-slate-900" />
          </div>
          <span className="font-black text-lg tracking-tight" style={{ color: darkMode ? 'white' : '#1e293b' }}>
            Insure<span style={{ color: '#c9a227' }}>Sites</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-1">
          {templatesData.map((tmpl) => (
            <button key={tmpl.id} onClick={() => onOpenTemplateSelector?.() || onSelectTemplate(tmpl.id)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer"
              style={{ color: darkMode ? 'rgba(255,255,255,0.5)' : '#64748b' }}>
              {getT(tmpl.nameKey)}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-all"
            style={{ color: darkMode ? 'rgba(255,255,255,0.6)' : '#64748b' }}
          >
            <Globe size={16} />
            {language.toUpperCase()}
          </button>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg transition-all"
            style={{ color: darkMode ? 'rgba(255,255,255,0.6)' : '#64748b' }}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => onOpenTemplateSelector?.() || onSelectTemplate('authority')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:-translate-y-0.5 transition-all"
            style={{ background: 'linear-gradient(135deg, #c9a227, #f0c842)', color: '#0f172a' }}
          >
            {isEs ? 'Ver Plantillas' : 'Browse Templates'} <ArrowRight size={14} />
          </button>
        </div>
      </nav>

      {/* ── HERO ───────────────────────────────────── */}
      <section className="relative px-8 py-24 text-center overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
          style={{ background: '#1e3a5f' }} />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
          style={{ background: '#c9a227' }} />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm mb-8"
            style={{ borderColor: 'rgba(201,162,39,0.4)', background: 'rgba(201,162,39,0.1)', color: '#c9a227' }}>
            <Shield size={13} style={{ color: '#c9a227' }} />
            {isEs ? 'La herramienta #1 para agentes de seguros que quieren crecer' : 'The #1 tool for insurance agents who want to grow'}
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6" style={{ color: darkMode ? 'white' : '#1e293b' }}>
            {isEs ? 'Sin sitio web,' : 'No website,'}<br />
            <span style={{ background: 'linear-gradient(135deg, #c9a227, #f0c842)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {isEs ? 'estás perdiendo clientes.' : 'you\'re losing clients.'}
            </span>
          </h1>

          <p className="text-xl max-w-2xl mx-auto mb-6 leading-relaxed" style={{ color: darkMode ? 'rgba(255,255,255,0.55)' : '#64748b' }}>
            {isEs
              ? 'El 81% de los consumidores investigan en línea antes de comprar un seguro. Si no te encuentran, le compran a otro agente. Tu sitio web profesional trabaja para ti 24/7 — generando leads mientras duermes.'
              : '81% of consumers research online before buying insurance. If they can\'t find you, they buy from another agent. Your professional website works for you 24/7 — generating leads while you sleep.'}
          </p>

          <p className="text-base max-w-xl mx-auto mb-10 font-semibold" style={{ color: '#c9a227' }}>
            {isEs
              ? 'Elige tu plantilla, previsualiza el resultado — y nosotros lo construimos por ti.'
              : 'Pick your template, preview the result — and we build it for you.'}
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
            {features.map((f) => (
              <span key={f} className="flex items-center gap-1.5 text-sm" style={{ color: darkMode ? 'rgba(255,255,255,0.6)' : '#64748b' }}>
                <Check size={14} className="text-green-400" /> {f}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => onOpenTemplateSelector?.() || onSelectTemplate('authority')}
              className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm shadow-xl hover:-translate-y-0.5 transition-all"
              style={{ background: 'linear-gradient(135deg, #c9a227, #f0c842)', color: '#0f172a' }}
            >
              {isEs ? 'Quiero Más Clientes' : 'Get More Clients'} <ArrowRight size={16} />
            </button>
            <a href="#how-it-works"
              className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm border hover:-translate-y-0.5 transition-all"
              style={{ borderColor: darkMode ? 'rgba(255,255,255,0.2)' : '#e2e8f0', color: darkMode ? 'rgba(255,255,255,0.7)' : '#64748b', background: 'transparent' }}
            >
              {isEs ? '¿Cómo funciona?' : 'How does it work?'}
            </a>
          </div>
        </motion.div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────── */}
      <section id="how-it-works" className="px-8 py-20 border-t" style={{ borderColor: darkMode ? 'rgba(255,255,255,0.08)' : '#e2e8f0', background: darkMode ? 'rgba(255,255,255,0.02)' : '#ffffff' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#c9a227' }}>
              {isEs ? 'ASÍ DE FÁCIL' : 'AS EASY AS'}
            </p>
            <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ color: darkMode ? 'white' : '#1e293b' }}>
              {isEs ? '4 Pasos Para Tu Sitio Web' : '4 Steps to Your Website'}
            </h2>
            <p className="text-lg max-w-xl mx-auto" style={{ color: darkMode ? 'rgba(255,255,255,0.5)' : '#64748b' }}>
              {isEs
                ? 'Sin código, sin complicaciones. Explora, elige, y nosotros hacemos el resto.'
                : 'No code, no hassle. Browse, choose, and we handle the rest.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative rounded-2xl p-6 border"
                  style={{ background: darkMode ? 'rgba(255,255,255,0.03)' : '#f8fafc', borderColor: darkMode ? 'rgba(255,255,255,0.08)' : '#e2e8f0' }}
                >
                  {/* Step number */}
                  <span className="absolute top-4 right-4 text-xs font-black" style={{ color: darkMode ? 'rgba(255,255,255,0.15)' : '#cbd5e1' }}>
                    {item.step}
                  </span>
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: item.color + '20' }}>
                    <Icon size={22} style={{ color: item.color }} />
                  </div>
                  <h3 className="font-black text-base mb-2" style={{ color: darkMode ? 'white' : '#1e293b' }}>
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: darkMode ? 'rgba(255,255,255,0.45)' : '#64748b' }}>
                    {item.desc}
                  </p>
                  {/* Connector arrow */}
                  {i < howItWorks.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                      <ArrowRight size={16} style={{ color: darkMode ? 'rgba(255,255,255,0.2)' : '#cbd5e1' }} />
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => onOpenTemplateSelector?.() || onSelectTemplate('authority')}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm shadow-lg hover:-translate-y-0.5 transition-all"
              style={{ background: 'linear-gradient(135deg, #c9a227, #f0c842)', color: '#0f172a' }}
            >
              {isEs ? 'Empezar Ahora' : 'Get Started Now'} <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ── TEMPLATE CARDS ─────────────────── */}
      <section className="px-8 py-20 border-t" style={{ borderColor: darkMode ? 'rgba(255,255,255,0.1)' : '#e2e8f0' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: '#c9a227' }}>
              {isEs ? 'ELIGE TU ESTILO' : 'CHOOSE YOUR STYLE'}
            </p>
            <h2 className="text-3xl font-black mb-3" style={{ color: darkMode ? 'white' : '#1e293b' }}>
              {isEs ? '6 Plantillas Para Cada Objetivo' : '6 Templates for Every Goal'}
            </h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: darkMode ? 'rgba(255,255,255,0.5)' : '#64748b' }}>
              {isEs
                ? 'Haz clic en cualquier plantilla para previsualizarla en vivo y personalizarla con tus colores e información.'
                : 'Click any template to preview it live and customize it with your colors and information.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templatesData.map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group relative rounded-2xl overflow-hidden border transition-all hover:-translate-y-1 cursor-pointer"
                style={{ borderColor: darkMode ? 'rgba(255,255,255,0.1)' : '#e2e8f0', background: darkMode ? 'rgba(255,255,255,0.03)' : '#ffffff' }}
                onClick={() => onOpenTemplateSelector?.() || onSelectTemplate(template.id)}
              >
                <div className="aspect-[16/10] flex items-center justify-center relative overflow-hidden"
                  style={{ background: darkMode ? 'linear-gradient(135deg, rgba(30,58,95,0.3), rgba(10,15,30,0.8))' : 'linear-gradient(135deg, #f1f5f9, #e2e8f0)' }}>
                  <div className="text-center">
                    <span className="inline-block text-4xl font-black tracking-tight" style={{ color: darkMode ? 'rgba(255,255,255,0.8)' : '#475569' }}>
                      {getT(template.nameKey)}
                    </span>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: 'rgba(0,0,0,0.45)' }}>
                    <span className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm text-slate-900"
                      style={{ background: 'linear-gradient(135deg, #c9a227, #f0c842)' }}>
                      <Eye size={15} /> {isEs ? 'Ver Plantilla' : 'Preview'}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-black uppercase tracking-widest px-2 py-1 rounded-full text-white"
                      style={{ background: template.tagColor }}>
                      {getT(template.tagKey)}
                    </span>
                  </div>
                  <p className="text-xs font-semibold mb-1" style={{ color: darkMode ? 'rgba(255,255,255,0.5)' : '#64748b' }}>
                    {tt.templates?.bestFor}: <span style={{ color: darkMode ? 'rgba(255,255,255,0.7)' : '#334155' }}>{getT(template.bestForKey)}</span>
                  </p>
                  <p className="text-xs mb-4 line-clamp-2" style={{ color: darkMode ? 'rgba(255,255,255,0.35)' : '#94a3b8' }}>{getT(template.descKey)}</p>
                  <button
                    onClick={(e) => { e.stopPropagation(); onOpenTemplateSelector?.() || onSelectTemplate(template.id) }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm shadow-md hover:-translate-y-0.5 transition-all"
                    style={{ background: 'linear-gradient(135deg, #c9a227, #f0c842)', color: '#0f172a' }}
                  >
                    <Eye size={14} /> {isEs ? 'Previsualizar y Seleccionar' : 'Preview & Select'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="px-8 py-8 border-t flex items-center justify-between text-sm" style={{ borderColor: darkMode ? 'rgba(255,255,255,0.05)' : '#e2e8f0', color: darkMode ? 'rgba(255,255,255,0.25)' : '#94a3b8' }}>
        <div className="flex items-center gap-2">
          <Shield size={15} style={{ color: '#c9a227' }} />
          <span className="font-bold" style={{ color: darkMode ? 'rgba(255,255,255,0.4)' : '#64748b' }}>InsureSites</span>
        </div>
        <p>{isEs ? 'Construido para profesionales de seguros' : 'Built for insurance professionals'} · © {new Date().getFullYear()}</p>
        <p style={{ color: darkMode ? 'rgba(255,255,255,0.2)' : '#cbd5e1' }}>
          {isEs ? 'Desarrollado por' : 'Powered by'}{' '}
          <span className="font-semibold" style={{ color: '#c9a227' }}>DCNetworks</span>
        </p>
      </footer>
    </div>
  )
}
