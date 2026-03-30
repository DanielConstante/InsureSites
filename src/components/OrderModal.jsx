import { useState } from 'react'
import { X, Check, Send } from 'lucide-react'
import { useBuilder } from '@/context/BuilderContext'
import { translations } from '@/lib/i18n'
import { palettes } from '@/lib/palettes'

const templateNames = {
  authority: { en: 'The Authority', es: 'La Autoridad' },
  climber:   { en: 'The Climber',   es: 'El Ascensor' },
  educator:  { en: 'The Educator',  es: 'El Educador' },
  community: { en: 'The Community', es: 'La Comunidad' },
  hustler:   { en: 'The Hustler',   es: 'El Hustler' },
  simplify:  { en: 'Simplify',      es: 'Simplify' },
}

export default function OrderModal({ onClose }) {
  const { selectedTemplate, selectedPalette, language } = useBuilder()
  const isEs = language === 'es'
  const tt = translations[language]
  const palette = palettes.find((p) => p.id === selectedPalette)
  const paletteName = palette ? tt.palettes?.[
    palette.id.replace(/-([a-z])/g, (_, c) => c.toUpperCase())
  ]?.name || palette.id : selectedPalette

  const [form, setForm] = useState({ name: '', phone: '', email: '', info: '' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const encode = (data) =>
    Object.entries(data)
      .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
      .join('&')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({
          'form-name': 'order-request',
          template: templateNames[selectedTemplate]?.en || selectedTemplate,
          palette: paletteName,
          ...form,
        }),
      })
      setSubmitted(true)
    } catch {
      setError(isEs ? 'Error al enviar. Intenta de nuevo.' : 'Submission failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl p-6 shadow-2xl"
        style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.12)' }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 transition-colors"
          style={{ color: 'rgba(255,255,255,0.35)' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'white')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div className="text-center py-10">
            <div className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center"
              style={{ background: 'rgba(74,222,128,0.15)' }}>
              <Check size={32} className="text-green-400" />
            </div>
            <h3 className="text-2xl font-black text-white mb-2">
              {isEs ? '¡Pedido Enviado!' : 'Order Received!'}
            </h3>
            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
              {isEs
                ? 'Recibimos tu solicitud. Te contactaremos pronto para construir tu sitio.'
                : "We've received your request. We'll reach out soon to build your site."}
            </p>
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl font-bold text-slate-900 text-sm"
              style={{ background: 'linear-gradient(135deg, #c9a227, #f0c842)' }}
            >
              {isEs ? 'Cerrar' : 'Close'}
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-black text-white mb-1">
              {isEs ? 'Solicitar Mi Sitio Web' : 'Request My Website'}
            </h2>
            <p className="text-sm mb-5" style={{ color: 'rgba(255,255,255,0.45)' }}>
              {isEs
                ? 'Tu selección está lista. Completa tu información y te construimos el sitio.'
                : "Your selection is ready. Fill in your details and we'll build your site."}
            </p>

            {/* Selection summary */}
            <div className="flex gap-3 mb-5">
              <div className="flex-1 rounded-xl p-3 border" style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}>
                <p className="text-xs mb-1.5 font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  {isEs ? 'Plantilla' : 'Template'}
                </p>
                <p className="text-sm font-bold text-white">
                  {templateNames[selectedTemplate]?.[isEs ? 'es' : 'en'] || selectedTemplate}
                </p>
              </div>
              <div className="flex-1 rounded-xl p-3 border" style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}>
                <p className="text-xs mb-1.5 font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  {isEs ? 'Paleta' : 'Palette'}
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {palette?.preview?.slice(0, 3).map((c, i) => (
                      <div key={i} className="w-4 h-4 rounded-full shadow" style={{ background: c }} />
                    ))}
                  </div>
                  <span className="text-xs text-white/60">{paletteName}</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3" name="order-request" data-netlify="true" netlify-honeypot="bot-field">
              <input type="hidden" name="form-name" value="order-request" />
              <input type="hidden" name="template" value={templateNames[selectedTemplate]?.en || selectedTemplate} />
              <input type="hidden" name="palette" value={paletteName} />
              <p hidden><input name="bot-field" /></p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-widest block mb-1.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                    {isEs ? 'Nombre' : 'Name'} *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl text-sm text-white focus:outline-none transition-all"
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                    placeholder={isEs ? 'Tu nombre' : 'Your name'}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-widest block mb-1.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                    {isEs ? 'Teléfono' : 'Phone'} *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl text-sm text-white focus:outline-none transition-all"
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-widest block mb-1.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  {isEs ? 'Correo electrónico' : 'Email'} *
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl text-sm text-white focus:outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                  placeholder="you@agency.com"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-widest block mb-1.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  {isEs ? 'Información para tu sitio' : 'Information for your website'} *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.info}
                  onChange={(e) => setForm((p) => ({ ...p, info: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl text-sm text-white focus:outline-none transition-all resize-none"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                  placeholder={isEs
                    ? 'Cuéntanos sobre tu agencia: nombre, ciudad, licencia, servicios que ofreces, qué quieres incluir en tu sitio...'
                    : 'Tell us about your agency: name, city, license number, services you offer, anything you want on your site...'}
                />
              </div>

              {error && (
                <p className="text-sm text-red-400 text-center">{error}</p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-black text-slate-900 shadow-lg hover:-translate-y-0.5 transition-all text-sm mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(135deg, #c9a227, #f0c842)' }}
              >
                {submitting ? (
                  <div className="w-4 h-4 rounded-full border-2 border-slate-900 border-t-transparent animate-spin" />
                ) : (
                  <Send size={16} />
                )}
                {submitting
                  ? (isEs ? 'Enviando...' : 'Sending...')
                  : (isEs ? 'Enviar Solicitud' : 'Send Request')}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
