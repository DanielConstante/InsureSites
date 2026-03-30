import { createContext, useContext, useState, useEffect } from 'react'
import { applyPalette } from '@/lib/palettes'

const BuilderContext = createContext(null)

export function BuilderProvider({ children }) {
  const [selectedTemplate, setSelectedTemplate] = useState('authority')
  const [selectedPalette, setSelectedPalette] = useState('navy-trust')
  const [darkMode, setDarkMode] = useState(false)
  const [language, setLanguage] = useState('es')
  const [device, setDevice] = useState('desktop')
  const [activeStep, setActiveStep] = useState(0)
  const [customization, setCustomization] = useState({
    agentName: 'John Smith',
    agencyName: 'Smith Insurance Agency',
    headline: 'Protecting Families Across America',
    subheadline: 'Trusted life insurance solutions for over 20 years',
    phone: '(555) 123-4567',
    email: 'john@smithinsurance.com',
    license: 'NPN12345678',
    city: 'Austin, TX',
    services: ['life', 'medicare', 'retirement'],
    carriers: ['Mutual of Omaha', 'Aetna', 'Cigna', 'UnitedHealthcare'],
  })

  // Apply palette whenever it changes
  useEffect(() => {
    applyPalette(selectedPalette)
  }, [selectedPalette])

  // Dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    const root = document.documentElement
    if (darkMode) {
      root.style.setProperty('--theme-bg', '#1e293b')
      root.style.setProperty('--theme-bg-alt', '#0f172a')
      root.style.setProperty('--theme-text', '#e2e8f0')
      root.style.setProperty('--theme-text-light', '#94a3b8')
      root.style.setProperty('--theme-border', '#334155')
      root.style.setProperty('--theme-card', '#334155')
    } else {
      root.style.setProperty('--theme-bg', '#ffffff')
      root.style.setProperty('--theme-bg-alt', '#f8fafc')
      root.style.setProperty('--theme-text', '#1e293b')
      root.style.setProperty('--theme-text-light', '#64748b')
      root.style.setProperty('--theme-border', '#e2e8f0')
      root.style.setProperty('--theme-card', '#ffffff')
    }
  }, [darkMode])

  return (
    <BuilderContext.Provider
      value={{
        selectedTemplate, setSelectedTemplate,
        selectedPalette, setSelectedPalette,
        darkMode, setDarkMode,
        language, setLanguage,
        device, setDevice,
        activeStep, setActiveStep,
        customization, setCustomization,
      }}
    >
      {children}
    </BuilderContext.Provider>
  )
}

export function useBuilder() {
  return useContext(BuilderContext)
}
