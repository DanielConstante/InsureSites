import { useState, useEffect } from 'react'
import { BuilderProvider, useBuilder } from '@/context/BuilderContext'
import Navbar from '@/components/Navbar'
import StepSidebar from '@/components/StepSidebar'
import TemplateGallery from '@/components/TemplateGallery'
import PalettePicker from '@/components/PalettePicker'
import CustomizationForm from '@/components/CustomizationForm'
import LivePreview from '@/components/LivePreview'
import LandingPage from '@/pages/LandingPage'
import OrderModal from '@/components/OrderModal'
import TemplateSelector from '@/components/TemplateSelector'
import { motion, AnimatePresence } from 'framer-motion'
import { Laptop, Shield } from 'lucide-react'

function BuilderContent({ onBackToLanding }) {
  const { activeStep, setSelectedTemplate } = useBuilder()
  const [showOrderModal, setShowOrderModal] = useState(false)

  const stepContent = [
    <TemplateGallery key="templates" />,
    <PalettePicker key="palettes" />,
    <CustomizationForm key="customize" />,
  ]

  return (
    <div className="flex flex-col h-screen gradient-bg overflow-hidden">
      <Navbar onBackToLanding={onBackToLanding} />

      {/* Animated background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-20 blur-3xl animate-float"
          style={{ background: 'var(--color-primary-light)' }} />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full opacity-20 blur-3xl animate-float"
          style={{ background: 'var(--color-secondary)', animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-10 blur-3xl animate-pulse-slow"
          style={{ background: 'var(--color-primary)' }} />
      </div>

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden" style={{ position: 'relative', zIndex: 10 }}>
        {/* Sidebar */}
        <div className="w-72 shrink-0 border-r border-white/10 overflow-y-auto overflow-x-hidden flex flex-col" style={{ background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(20px)' }}>
          <StepSidebar onOpenOrder={() => setShowOrderModal(true)}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.2 }}
              >
                {stepContent[activeStep]}
              </motion.div>
            </AnimatePresence>
          </StepSidebar>
        </div>

        {/* Preview panel */}
        <div className="flex-1 overflow-hidden">
          <LivePreview />
        </div>
      </div>

      {/* Order modal — rendered at root level to escape sidebar stacking context */}
      {showOrderModal && <OrderModal onClose={() => setShowOrderModal(false)} />}
    </div>
  )
}

function AppShell() {
  const [view, setView] = useState('landing') // 'landing' | 'builder' | 'mobile-blocked'
  const [isMobile, setIsMobile] = useState(false)
  const [showTemplateSelector, setShowTemplateSelector] = useState(false)
  const { setSelectedTemplate, setActiveStep, language } = useBuilder()

  const isEs = language === 'es'

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleSelectTemplate = (templateId) => {
    if (isMobile) {
      setView('mobile-blocked')
      return
    }
    setSelectedTemplate(templateId)
    setActiveStep(0)
    setView('builder')
  }

  const handleGoToBuilder = () => {
    setView('builder')
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {view === 'landing' ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
          >
            <LandingPage 
              onSelectTemplate={handleSelectTemplate} 
              onOpenTemplateSelector={() => setShowTemplateSelector(true)}
            />
          </motion.div>
        ) : view === 'mobile-blocked' ? (
          <motion.div
            key="mobile-blocked"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex items-center justify-center p-6"
            style={{ background: '#0f172a' }}
          >
            <div className="text-center max-w-md">
              <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #c9a227, #f0c842)' }}>
                <Laptop size={36} className="text-slate-900" />
              </div>
              <h1 className="text-2xl font-black text-white mb-4">
                {isEs ? 'Se requiere Laptop o Desktop' : 'Laptop or Desktop Required'}
              </h1>
              <p className="text-slate-400 mb-6">
                {isEs 
                  ? 'El editor de sitios web funciona mejor en laptops y desktops. Por favor, accede desde un dispositivo con pantalla más grande para continuar editando tu sitio.'
                  : 'The website builder works best on laptops and desktops. Please access from a larger screen device to continue editing your site.'
                }
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-amber-400 mb-6">
                <Shield size={16} />
                <span>{isEs ? 'Tus cambios se han guardado' : 'Your changes have been saved'}</span>
              </div>
              <button
                onClick={() => setView('landing')}
                className="px-6 py-3 rounded-xl font-bold"
                style={{ background: 'linear-gradient(135deg, #c9a227, #f0c842)', color: '#0f172a' }}
              >
                {isEs ? 'Volver al Inicio' : 'Back to Home'}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="builder"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ height: '100vh' }}
          >
            <BuilderContent onBackToLanding={() => setView('landing')} />
          </motion.div>
        )}
      </AnimatePresence>
      <TemplateSelector 
        isOpen={showTemplateSelector}
        onClose={() => setShowTemplateSelector(false)}
        onSelectTemplate={handleSelectTemplate}
        requireDesktop={isMobile}
      />
    </>
  )
}

export default function App() {
  return (
    <BuilderProvider>
      <AppShell />
    </BuilderProvider>
  )
}
