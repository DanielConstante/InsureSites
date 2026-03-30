import { useBuilder } from '@/context/BuilderContext'
import Input from '@/components/ui/Input'
import { translations } from '@/lib/i18n'
import { motion } from 'framer-motion'

const serviceOptions = [
  { id: 'iul', labelKey: 'services.iul.title' },
  { id: 'term', labelKey: 'services.term.title' },
  { id: 'finalExpense', labelKey: 'services.finalExpense.title' },
]

const carrierOptions = ['Transamerica', 'American Amicable', 'Mutual of Omaha', 'F&G', 'Ethos', 'National Life Group']

export default function CustomizationForm() {
  const { customization, setCustomization, language } = useBuilder()
  const t = translations[language]
  const ct = t.customize

  const getT = (key) => {
    const keys = key.split('.')
    let value = t
    for (const k of keys) value = value?.[k]
    return value || key
  }

  const update = (field, value) => setCustomization((prev) => ({ ...prev, [field]: value }))

  const toggleService = (id) => {
    setCustomization((prev) => ({
      ...prev,
      services: prev.services.includes(id)
        ? prev.services.filter((s) => s !== id)
        : [...prev.services, id],
    }))
  }

  const toggleCarrier = (carrier) => {
    setCustomization((prev) => ({
      ...prev,
      carriers: prev.carriers.includes(carrier)
        ? prev.carriers.filter((c) => c !== carrier)
        : [...prev.carriers, carrier],
    }))
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col gap-5"
    >
      {/* Agent Info */}
      <section>
        <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">{ct.agentInfo || 'Agent Info'}</h3>
        <div className="flex flex-col gap-3">
          <Input
            label={ct.agencyName}
            placeholder={language === 'es' ? 'Tu nombre o agencia' : 'Your name or agency'}
            value={customization.agentName}
            onChange={(e) => update('agentName', e.target.value)}
          />
          <Input
            label={ct.headline}
            placeholder={language === 'es' ? 'Tu título principal' : 'Your main headline'}
            value={customization.headline}
            onChange={(e) => update('headline', e.target.value)}
          />
          <Input
            label={ct.subheadline}
            placeholder={language === 'es' ? 'Texto de apoyo' : 'Supporting text'}
            value={customization.subheadline}
            onChange={(e) => update('subheadline', e.target.value)}
          />
        </div>
      </section>

      {/* Contact */}
      <section>
        <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">{ct.contact || 'Contact'}</h3>
        <div className="flex flex-col gap-3">
          <Input label={ct.phone} placeholder="(555) 123-4567" value={customization.phone} onChange={(e) => update('phone', e.target.value)} />
          <Input label={ct.email} placeholder="you@agency.com" value={customization.email} onChange={(e) => update('email', e.target.value)} />
          <Input label={ct.city} placeholder="Austin, TX" value={customization.city} onChange={(e) => update('city', e.target.value)} />
          <Input label={ct.license} placeholder="NPN12345678" value={customization.license} onChange={(e) => update('license', e.target.value)} />
        </div>
      </section>

      {/* Services */}
      <section>
        <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">{ct.servicesOffered || 'Services Offered'}</h3>
        <div className="flex flex-col gap-2">
          {serviceOptions.map((svc) => (
            <label key={svc.id} className="flex items-center gap-2.5 cursor-pointer group">
              <div
                onClick={() => toggleService(svc.id)}
                className={`w-4 h-4 rounded border transition-all flex items-center justify-center ${
                  customization.services.includes(svc.id)
                    ? 'bg-secondary border-secondary'
                    : 'border-white/30 bg-white/5 group-hover:border-white/50'
                }`}
              >
                {customization.services.includes(svc.id) && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="#0f172a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-white/70 group-hover:text-white transition-colors">{getT(svc.labelKey)}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Carriers */}
      <section>
        <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3">{ct.carriers || 'Carrier Appointments'}</h3>
        <div className="flex flex-wrap gap-2">
          {carrierOptions.map((carrier) => (
            <button
              key={carrier}
              onClick={() => toggleCarrier(carrier)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                customization.carriers.includes(carrier)
                  ? 'bg-secondary/20 border-secondary/50 text-white'
                  : 'bg-white/5 border-white/15 text-white/50 hover:border-white/30 hover:text-white/80'
              }`}
            >
              {carrier}
            </button>
          ))}
        </div>
      </section>
    </motion.div>
  )
}
