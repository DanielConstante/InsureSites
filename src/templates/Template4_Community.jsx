import { useBuilder } from '@/context/BuilderContext'
import { translations } from '@/lib/i18n'
import { Heart, Users, Calendar, Coffee, MapPin, Phone, Mail, Star, Check, Stethoscope, Sun, Laptop, HeartHandshake, TreePine, Handshake, Home } from 'lucide-react'

const InstagramIcon = ({ size = 18, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)

const FacebookIcon = ({ size = 18, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
)
import { motion } from 'framer-motion'

const eventsEn = [
  { title: 'Medicare 101 Workshop', date: 'Jan 15, 2025', time: '10:00 AM', spots: 8, location: 'Community Center', icon: Stethoscope },
  { title: 'Retirement Planning Seminar', date: 'Jan 22, 2025', time: '6:00 PM', spots: 3, location: 'Public Library', icon: Sun },
  { title: 'IUL Q&A Session', date: 'Feb 1, 2025', time: '11:00 AM', spots: 12, location: 'Online (Zoom)', icon: Laptop },
  { title: 'Family Financial Planning Night', date: 'Feb 14, 2025', time: '7:00 PM', spots: 20, location: 'Community Center', icon: HeartHandshake },
]

const eventsEs = [
  { title: 'Taller de Medicare 101', date: '15 Ene, 2025', time: '10:00 AM', spots: 8, location: 'Centro Comunitario', icon: Stethoscope },
  { title: 'Seminario de Planificación de Jubilación', date: '22 Ene, 2025', time: '6:00 PM', spots: 3, location: 'Biblioteca Pública', icon: Sun },
  { title: 'Sesión de Preguntas de IUL', date: '1 Feb, 2025', time: '11:00 AM', spots: 12, location: 'En línea (Zoom)', icon: Laptop },
  { title: 'Noche de Planificación Financiera Familiar', date: '14 Feb, 2025', time: '7:00 PM', spots: 20, location: 'Centro Comunitario', icon: HeartHandshake },
]

const valuesEn = [
  { icon: HeartHandshake, title: 'Family First', desc: 'We treat every client like a member of our own family. Your needs come before any sale.' },
  { icon: TreePine, title: 'Local Roots', desc: 'We live here, too. Your community is our community. We\'re invested in your future.' },
  { icon: Handshake, title: 'No Pressure', desc: 'Education first. We answer your questions honestly, never using pushy sales tactics.' },
]

const valuesEs = [
  { icon: HeartHandshake, title: 'Familia Primero', desc: 'Tratamos a cada cliente como parte de nuestra propia familia. Tus necesidades vienen antes de cualquier venta.' },
  { icon: TreePine, title: 'Raíces Locales', desc: 'Nosotros también vivimos aquí. Tu comunidad es nuestra comunidad. Estamos invertidos en tu futuro.' },
  { icon: Handshake, title: 'Sin Presión', desc: 'Educación primero. Respondemos tus preguntas honestamente, sin tácticas de venta agresivas.' },
]

export default function Template4_Community({ darkMode = false }) {
  const { customization, language, device } = useBuilder()
  const isMobile = device === 'mobile'
  const t = translations[language]?.templates?.community || {}
  const isEs = language === 'es'
  const events = isEs ? eventsEs : eventsEn
  const values = isEs ? valuesEs : valuesEn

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

      {/* ── WARM NAV ───────────────────────────────── */}
      <nav className="sticky top-0 z-50 shadow-sm border-b flex items-center justify-between px-6 py-4" style={{ background: colors.card, borderColor: colors.border }}>
        <div className="flex items-center gap-2">
          <Heart size={22} fill="currentColor" style={{ color: 'var(--color-secondary)' }} />
          <span className="font-black text-lg" style={{ color: 'var(--color-primary)' }}>{customization.agencyName}</span>
        </div>
        <div className={`${isMobile ? 'hidden' : 'flex'} items-center gap-5 text-sm font-medium`} style={{ color: 'var(--color-text-light)' }}>
          {[t.nav?.about || 'Home', t.nav?.events || 'Events', t.nav?.resources || 'About', t.nav?.contact || 'Contact'].map((item) => (
            <a key={item} href="#" className="hover:text-primary transition-colors">{item}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {/* Social media links */}
          <a href="#" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--color-primary)' }}>
            <InstagramIcon size={18} />
          </a>
          <a href="#" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--color-primary)' }}>
            <FacebookIcon size={18} />
          </a>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold text-white shadow-md hover:-translate-y-0.5 transition-all"
            style={{ background: 'var(--color-primary)' }}>
            <Coffee size={14} /> {isEs ? 'Hablemos' : "Let's Chat"}
          </button>
        </div>
      </nav>

      {/* ── HERO ───────────────────────────────────── */}
      <section className="px-6 py-20 text-center" style={{ background: `linear-gradient(180deg, var(--color-bg-alt) 0%, #fff 70%)` }}>
        {/* Family photo placeholder */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center shadow-xl border-4 border-white"
          style={{ background: 'var(--color-bg-alt)' }}
        >
          <Users size={56} style={{ color: 'var(--color-primary)' }} />
        </motion.div>

        <div className="flex items-center justify-center gap-2 mb-5">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-bold text-white shadow-md"
            style={{ background: 'var(--color-primary)' }}>
            <MapPin size={12} /> {t.hero?.badge || 'Your Local Insurance Family in'} {customization.city}
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-black mb-4" style={{ color: 'var(--color-primary)' }}>
          {customization.headline}
        </h1>
        <p className="text-xl max-w-xl mx-auto mb-8" style={{ color: 'var(--color-text-light)' }}>
          {customization.subheadline}
        </p>

        {/* Welcome message */}
        <div className="max-w-xl mx-auto p-5 rounded-2xl mb-8 text-left"
          style={{ background: 'var(--color-bg-alt)', border: '1px solid rgba(0,0,0,0.05)' }}>
          <p className="italic leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
            {isEs
              ? `"¡Hola, soy ${customization.agentName}! Soy un profesional de seguros licenciado y parte de la comunidad de ${customization.city}. Creo que cada familia merece orientación honesta y sin presión. Tomemos un café y hablemos de lo mejor para TU familia."`
              : `"Hi, I'm ${customization.agentName}! I'm a ${customization.city} local and a licensed insurance professional. I believe every family deserves honest, pressure-free guidance. Let's grab coffee and talk about what's best for YOUR family."`}
          </p>
          <p className="text-sm font-bold mt-3" style={{ color: 'var(--color-primary)' }}>— {customization.agentName}</p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          <button className="flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white shadow-lg hover:-translate-y-0.5 transition-all"
            style={{ background: 'var(--color-primary)' }}>
            <Coffee size={18} /> {isEs ? 'Agendar Café' : 'Schedule Coffee Chat'}
          </button>
          <button className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold border-2 hover:-translate-y-0.5 transition-all"
            style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}>
            <Calendar size={18} /> {t.events?.title || 'View Events'}
          </button>
        </div>

        {/* Social media links under hero */}
        <div className="flex items-center justify-center gap-4 mt-8 text-sm" style={{ color: 'var(--color-text-light)' }}>
          <a href="#" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
            <InstagramIcon size={16} /> @{customization.agentName.toLowerCase().replace(' ', '')}
          </a>
          <a href="#" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
            <Facebook size={16} /> {customization.agencyName}
          </a>
        </div>
      </section>

      {/* ── COMMUNITY STATS ────────────────────────── */}
      <section className="px-6 py-14 text-white" style={{ background: 'var(--color-primary)' }}>
        <div className={`max-w-4xl mx-auto grid ${isMobile ? 'grid-cols-1' : 'grid-cols-3'} gap-8 text-center`}>
          {[
            { labelEn: 'Local Families Served', labelEs: 'Familias Locales Atendidas', value: '300+', icon: Users },
            { labelEn: 'Years in Community', labelEs: 'Años en la Comunidad', value: '15', icon: Home },
            { labelEn: 'Free Workshops Hosted', labelEs: 'Talleres Gratuitos Realizados', value: '80+', icon: Calendar },
          ].map((stat) => (
            <div key={stat.labelEn}>
              <div className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.15)' }}>
                {stat.icon && <stat.icon size={28} className="text-white" />}
              </div>
              <p className="text-4xl font-black mb-1" style={{ color: 'var(--color-secondary)' }}>{stat.value}</p>
              <p className="text-sm text-white/70">{isEs ? stat.labelEs : stat.labelEn}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── VALUES SECTION ─────────────────────────── */}
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-center mb-3" style={{ color: 'var(--color-primary)' }}>
            {t.values?.title || 'How We Work With Families'}
          </h2>
          <p className="text-center mb-12" style={{ color: 'var(--color-text-light)' }}>
            {t.values?.subtitle || 'We put relationships before policies, always.'}
          </p>
          <div className={`grid grid-cols-1 ${!isMobile && 'md:grid-cols-3'} gap-6`}>
            {values.map((val, i) => {
              const ValIcon = val.icon
              return (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="p-7 rounded-2xl text-center shadow-sm hover:shadow-md transition-all" style={{ background: colors.card, borderColor: colors.border }}
              >
                <div className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center" style={{ background: 'var(--color-bg-alt)' }}>
                  <ValIcon size={32} style={{ color: 'var(--color-secondary)' }} />
                </div>
                <h3 className="font-black text-xl mb-3" style={{ color: 'var(--color-primary)' }}>{val.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-light)' }}>{val.desc}</p>
              </motion.div>
            )})}
          </div>
        </div>
      </section>

      {/* ── EVENTS WITH REGISTRATION ────────────────── */}
      <section className="px-6 py-16" style={{ background: 'var(--color-bg-alt)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-black" style={{ color: 'var(--color-primary)' }}>{t.events?.title || 'Upcoming Events'}</h2>
              <p className="text-sm mt-1" style={{ color: 'var(--color-text-light)' }}>{t.events?.subtitle || 'Free educational workshops in'} {customization.city}</p>
            </div>
            <button className="text-sm font-semibold px-4 py-2 rounded-xl text-white" style={{ background: 'var(--color-primary)' }}>
              {isEs ? 'Ver Calendario Completo' : 'View Full Calendar'}
            </button>
          </div>
          <div className="flex flex-col gap-4">
            {events.map((event, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-5 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all" style={{ background: colors.card, borderColor: colors.border }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'var(--color-bg-alt)' }}>
                  {event.icon && <event.icon size={24} style={{ color: 'var(--color-primary)' }} />}
                </div>
                <div className="text-center shrink-0 hidden sm:block">
                  <Calendar size={20} style={{ color: 'var(--color-secondary)' }} className="mx-auto mb-1" />
                  <p className="text-xs font-semibold" style={{ color: 'var(--color-text-light)' }}>
                    {event.date.split(',')[0]}
                  </p>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold" style={{ color: 'var(--color-primary)' }}>{event.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                    {event.time} · <MapPin size={12} className="inline" /> {event.location}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-semibold text-amber-600 mb-2">
                    {event.spots <= 5
                      ? isEs ? `¡Solo ${event.spots} lugares!` : `Only ${event.spots} spots!`
                      : isEs ? `${event.spots} lugares disponibles` : `${event.spots} spots left`}
                  </p>
                  <button className="px-4 py-2 rounded-xl text-xs font-bold text-white hover:-translate-y-0.5 transition-all"
                    style={{ background: 'var(--color-primary)' }}>
                    {isEs ? 'Registrarse Gratis' : 'Register Free'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS (FAMILY STORIES) ──────────── */}
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-black text-center mb-3" style={{ color: 'var(--color-primary)' }}>
            {isEs ? 'Nuestra Comunidad Nos Quiere' : 'Our Community Loves Us'}
          </h2>
          <p className="text-center mb-12" style={{ color: 'var(--color-text-light)' }}>{isEs ? 'Clientes de largo plazo, como familia' : 'Long-term clients, like family'}</p>
          <div className={`grid grid-cols-1 ${!isMobile && 'md:grid-cols-2'} gap-6`}>
            {[
              { name: 'Sandra & Tom H.', storyEn: '12-year clients', storyEs: '12 años como clientes', quoteEn: 'They\'ve handled our whole family\'s insurance — kids, grandparents, everything. It\'s like having a family friend in the business. We couldn\'t trust anyone more.', quoteEs: 'Han manejado el seguro de toda nuestra familia — niños, abuelos, todo. Es como tener un amigo de la familia en el negocio. No podríamos confiar más en nadie.', avatar: Users, stars: 5 },
              { name: 'The Rodriguez Family', storyEn: '5-year clients', storyEs: '5 años como clientes', quoteEn: 'We attended their Medicare workshop, then became clients. Best financial decision we made as a young family. They made insurance simple and stress-free.', quoteEs: 'Asistimos a su taller de Medicare y luego nos convertimos en clientes. La mejor decisión financiera que tomamos como familia joven. Hicieron el seguro simple y sin estrés.', avatar: Users, stars: 5 },
              { name: 'Patricia M.', storyEn: '8-year client', storyEs: '8 años como cliente', quoteEn: 'After losing my husband, they helped me navigate everything. Patient, kind, and always available. I send all my friends here now.', quoteEs: 'Después de perder a mi esposo, me ayudaron a navegar todo. Pacientes, amables y siempre disponibles. Ahora envío a todos mis amigos aquí.', avatar: Users, stars: 5 },
              { name: 'The Johnson Family', storyEn: '3-year clients', storyEs: '3 años como clientes', quoteEn: 'We found them through a community workshop. Within 30 days we had life insurance for the whole family at a price we could afford. Incredible service.', quoteEs: 'Los encontramos a través de un taller comunitario. En 30 días teníamos seguro de vida para toda la familia a un precio que podíamos pagar. Servicio increíble.', avatar: Users, stars: 5 },
            ].map((testimonial, i) => {
              const AvatarIcon = testimonial.avatar
              return (
              <div key={i} className="p-6 rounded-2xl shadow-sm" style={{ background: colors.card, borderColor: colors.border }}>
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: testimonial.stars }).map((_, j) => (
                    <Star key={j} size={14} fill="currentColor" style={{ color: 'var(--color-secondary)' }} />
                  ))}
                </div>
                <p className="text-sm italic leading-relaxed mb-5" style={{ color: 'var(--color-text-light)' }}>
                  "{isEs ? testimonial.quoteEs : testimonial.quoteEn}"
                </p>
                <div className="flex items-center gap-3 pt-4" style={{ borderColor: colors.border, borderTopWidth: 1, borderTopStyle: 'solid' }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'var(--color-bg-alt)' }}>
                    <AvatarIcon size={20} style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <div>
                    <p className="font-bold text-sm" style={{ color: 'var(--color-primary)' }}>{testimonial.name}</p>
                    <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>{isEs ? testimonial.storyEs : testimonial.storyEn}</p>
                  </div>
                </div>
              </div>
            )})}
          </div>
        </div>
      </section>

      {/* ── COFFEE CHAT CTA ────────────────────────── */}
      <section className="px-6 py-20 text-center text-white"
        style={{ background: `linear-gradient(135deg, var(--color-primary), var(--color-primary-light))` }}>
        <Coffee size={44} className="mx-auto mb-5 opacity-70" />
        <h2 className="text-3xl md:text-4xl font-black mb-3">{isEs ? 'Tomemos un Café y Hablemos de Seguros' : 'Let\'s Grab Coffee & Talk Insurance'}</h2>
        <p className="text-white/70 mb-8 max-w-md mx-auto text-lg">
          {isEs
            ? 'Sin formularios, sin presión, sin discurso de ventas. Solo una conversación amigable sobre lo mejor para tu familia.'
            : 'No forms, no pressure, no sales pitch. Just a friendly conversation about what\'s best for your family.'}
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <button className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-slate-900 shadow-xl hover:-translate-y-1 transition-all"
            style={{ background: 'var(--color-secondary)' }}>
            <Coffee size={18} /> {isEs ? 'Agendar Mi Café Gratis' : 'Schedule My Free Coffee Chat'}
          </button>
          <a href={`tel:${customization.phone}`}
            className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white border-2 border-white/30 hover:bg-white/10 transition-all">
            <Phone size={18} /> {isEs ? 'Llamar ' : 'Call '}{customization.phone}
          </a>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────── */}
      <footer style={{ background: 'var(--color-primary-dark)' }}>
        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className={`flex ${isMobile ? 'flex-col' : 'flex-row'} justify-between items-center gap-6 pb-6 border-b border-white/10`}>
            <div className="flex items-center gap-2">
              <Heart size={20} fill="currentColor" style={{ color: 'var(--color-secondary)' }} />
              <span className="text-white font-bold text-lg">{customization.agencyName}</span>
            </div>
            <div className="flex gap-4">
              <a href="#" className="text-white/50 hover:text-white transition-colors"><InstagramIcon size={20} /></a>
              <a href="#" className="text-white/50 hover:text-white transition-colors"><FacebookIcon size={20} /></a>
            </div>
          </div>
          <div className={`flex ${isMobile ? 'flex-col' : 'flex-row'} justify-between items-center gap-4 pt-6 text-sm text-white/50`}>
            <div className="flex flex-wrap gap-4">
              <span className="flex items-center gap-1.5"><Phone size={13} /> {customization.phone}</span>
              <span className="flex items-center gap-1.5"><Mail size={13} /> {customization.email}</span>
              <span className="flex items-center gap-1.5"><MapPin size={13} /> {customization.city}</span>
            </div>
            <p>{isEs ? 'Licencia #' : 'License #'}{customization.license} · © {new Date().getFullYear()}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
