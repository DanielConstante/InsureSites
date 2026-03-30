import { Monitor, Tablet, Smartphone } from 'lucide-react'
import { useBuilder } from '@/context/BuilderContext'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { translations } from '@/lib/i18n'

const Template1 = lazy(() => import('@/templates/Template1_Authority'))
const Template2 = lazy(() => import('@/templates/Template2_Climber'))
const Template3 = lazy(() => import('@/templates/Template3_Educator'))
const Template4 = lazy(() => import('@/templates/Template4_Community'))
const Template5 = lazy(() => import('@/templates/Template5_Hustler'))
const Template6 = lazy(() => import('@/templates/Template6_Simplify'))

const deviceWidths = {
  desktop: '100%',
  tablet: '768px',
  mobile: '375px',
}

const deviceMaxWidths = {
  desktop: '1200px',
  tablet: '768px',
  mobile: '375px',
}

const templateMap = {
  authority: Template1,
  climber: Template2,
  educator: Template3,
  community: Template4,
  hustler: Template5,
  simplify: Template6,
}

export default function LivePreview() {
  const { device, setDevice, selectedTemplate, language, darkMode } = useBuilder()
  const t = translations[language].builder

  const devices = [
    { id: 'desktop', icon: Monitor, label: t.desktop },
    { id: 'tablet', icon: Tablet, label: t.tablet },
    { id: 'mobile', icon: Smartphone, label: t.mobile },
  ]

  const TemplateComponent = templateMap[selectedTemplate]

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center justify-center px-6 py-3 border-b border-white/10 shrink-0 gap-4">
        {/* Device toggle */}
        <div className="flex items-center gap-0.5 glass rounded-lg p-0.5">
          {devices.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setDevice(id)}
              title={label}
              className={cn(
                'flex items-center justify-center w-8 h-8 rounded-md text-xs font-medium transition-all duration-200',
                device === id
                  ? 'bg-secondary/20 text-white border border-secondary/40'
                  : 'text-white/40 hover:text-white/70'
              )}
            >
              <Icon size={16} />
            </button>
          ))}
        </div>
      </div>

      {/* Preview area */}
      <div className="flex-1 overflow-auto flex items-start justify-center p-4" style={{ background: darkMode ? '#0f172a' : '#f1f5f9' }}>
        <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedTemplate}-${device}-${darkMode}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="relative shadow-2xl overflow-hidden"
              style={{ 
                width: deviceWidths[device], 
                maxWidth: deviceMaxWidths[device],
                margin: device === 'desktop' ? '0 auto' : '0',
                background: darkMode ? '#1e293b' : '#ffffff',
              }}
            >
              <Suspense fallback={
                <div className="flex items-center justify-center h-64">
                  <div className="w-8 h-8 rounded-full border-2 border-secondary border-t-transparent animate-spin" />
                </div>
              }>
                <TemplateComponent darkMode={darkMode} />
              </Suspense>
            </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
