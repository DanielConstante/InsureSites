import { useState } from 'react'
import { BuilderProvider, useBuilder } from '@/context/BuilderContext'
import Navbar from '@/components/Navbar'
import StepSidebar from '@/components/StepSidebar'
import TemplateGallery from '@/components/TemplateGallery'
import PalettePicker from '@/components/PalettePicker'
import CustomizationForm from '@/components/CustomizationForm'
import LivePreview from '@/components/LivePreview'
import LandingPage from '@/pages/LandingPage'
import OrderModal from '@/components/OrderModal'
import { motion, AnimatePresence } from 'framer-motion'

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
  const [view, setView] = useState('landing') // 'landing' | 'builder'
  const { setSelectedTemplate, setActiveStep } = useBuilder()

  const handleSelectTemplate = (templateId) => {
    setSelectedTemplate(templateId)
    setActiveStep(0)
    setView('builder')
  }

  return (
    <AnimatePresence mode="wait">
      {view === 'landing' ? (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.3 }}
        >
          <LandingPage onSelectTemplate={handleSelectTemplate} />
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
  )
}

export default function App() {
  return (
    <BuilderProvider>
      <AppShell />
    </BuilderProvider>
  )
}
