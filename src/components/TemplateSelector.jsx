import { motion, AnimatePresence } from 'framer-motion'
import { X, Eye, Check, Shield, Globe, ChevronRight } from 'lucide-react'
import { useBuilder } from '@/context/BuilderContext'
import { translations } from '@/lib/i18n'

const templatesData = [
  { id: 'authority', nameKey: 'templates.authority.name', tagKey: 'templates.authority.tag', tagColor: '#3b82f6', bestForKey: 'templates.authority.bestFor', descKey: 'templates.authority.desc' },
  { id: 'climber', nameKey: 'templates.climber.name', tagKey: 'templates.climber.tag', tagColor: '#ef4444', bestForKey: 'templates.climber.bestFor', descKey: 'templates.climber.desc' },
  { id: 'educator', nameKey: 'templates.educator.name', tagKey: 'templates.educator.tag', tagColor: '#8b5cf6', bestForKey: 'templates.educator.bestFor', descKey: 'templates.educator.desc' },
  { id: 'community', nameKey: 'templates.community.name', tagKey: 'templates.community.tag', tagColor: '#10b981', bestForKey: 'templates.community.bestFor', descKey: 'templates.community.desc' },
  { id: 'hustler', nameKey: 'templates.hustler.name', tagKey: 'templates.hustler.tag', tagColor: '#0ea5e9', bestForKey: 'templates.hustler.bestFor', descKey: 'templates.hustler.desc' },
  { id: 'simplify', nameKey: 'templates.simplify.name', tagKey: 'templates.simplify.tag', tagColor: '#06b6d4', bestForKey: 'templates.simplify.bestFor', descKey: 'templates.simplify.desc' },
]

export default function TemplateSelector({ isOpen, onClose, onSelectTemplate, requireDesktop = false }) {
  const { language, darkMode } = useBuilder()
  const tt = translations[language]
  const isEs = language === 'es'

  const getT = (key) => {
    const keys = key.split('.')
    let value = tt
    for (const k of keys) value = value?.[k]
    return value || key
  }

  const handleSelect = (templateId) => {
    if (requireDesktop) {
      onSelectTemplate?.(templateId)
    } else {
      onSelectTemplate(templateId)
    }
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl"
            style={{ background: darkMode ? '#0f172a' : '#ffffff', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: darkMode ? 'rgba(255,255,255,0.1)' : '#e2e8f0' }}>
              <div>
                <h2 className="text-xl font-black" style={{ color: darkMode ? 'white' : '#1e293b' }}>
                  {isEs ? 'Elige Tu Plantilla' : 'Choose Your Template'}
                </h2>
                <p className="text-sm mt-1" style={{ color: darkMode ? 'rgba(255,255,255,0.5)' : '#64748b' }}>
                  {requireDesktop 
                    ? (isEs ? 'Selecciona una plantilla para continuar en desktop' : 'Select a template to continue on desktop')
                    : (isEs ? 'Haz clic en una plantilla para previsualizarla' : 'Click a template to preview it')
                  }
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg transition-colors"
                style={{ color: darkMode ? 'rgba(255,255,255,0.5)' : '#64748b', background: darkMode ? 'rgba(255,255,255,0.05)' : '#f1f5f9' }}
              >
                <X size={20} />
              </button>
            </div>

            <div className="overflow-y-auto p-5" style={{ maxHeight: 'calc(90vh - 140px)' }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {templatesData.map((template, index) => (
                  <motion.div
                    key={template.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group relative rounded-xl overflow-hidden border cursor-pointer transition-all hover:scale-[1.02]"
                    style={{ 
                      borderColor: darkMode ? 'rgba(255,255,255,0.1)' : '#e2e8f0',
                      background: darkMode ? 'rgba(255,255,255,0.03)' : '#ffffff',
                      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
                    }}
                    onClick={() => handleSelect(template.id)}
                  >
                    <div className="aspect-[16/10] flex items-center justify-center relative"
                      style={{ background: darkMode ? 'linear-gradient(135deg, rgba(30,58,95,0.4), rgba(10,15,30,0.9))' : 'linear-gradient(135deg, #f1f5f9, #e2e8f0)' }}>
                      <span className="text-xl font-black" style={{ color: darkMode ? 'rgba(255,255,255,0.7)' : '#475569' }}>
                        {getT(template.nameKey)}
                      </span>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ background: 'rgba(0,0,0,0.5)' }}>
                        <span className="flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm text-white">
                          <Eye size={15} /> {isEs ? 'Seleccionar' : 'Select'}
                        </span>
                      </div>
                    </div>
                    <div className="p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded text-white"
                          style={{ background: template.tagColor, fontSize: '10px' }}>
                          {getT(template.tagKey)}
                        </span>
                        <ChevronRight size={16} style={{ color: darkMode ? 'rgba(255,255,255,0.3)' : '#cbd5e1' }} />
                      </div>
                      <p className="text-xs font-semibold" style={{ color: darkMode ? 'rgba(255,255,255,0.6)' : '#64748b' }}>
                        {tt.templates?.bestFor}: {getT(template.bestForKey)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {requireDesktop && (
              <div className="p-4 border-t text-center" style={{ borderColor: darkMode ? 'rgba(255,255,255,0.1)' : '#e2e8f0' }}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm"
                  style={{ background: darkMode ? 'rgba(201,162,39,0.1)' : '#fef3c7', color: '#c9a227' }}>
                  <Shield size={16} />
                  {isEs 
                    ? 'El editor de sitios requiere una laptop o desktop para funcionar' 
                    : 'Site builder requires a laptop or desktop to work'}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
