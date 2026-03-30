import { Moon, Sun, Globe, Shield, ArrowLeft } from 'lucide-react'
import { useBuilder } from '@/context/BuilderContext'
import Switch from '@/components/ui/Switch'
import { motion } from 'framer-motion'

export default function Navbar({ onBackToLanding }) {
  const { darkMode, setDarkMode, language, setLanguage } = useBuilder()

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 glass border-b border-white/10"
    >
      <div className="px-5 h-14 flex items-center justify-between gap-4">
        {/* Left: back + logo */}
        <div className="flex items-center gap-3">
          {onBackToLanding && (
            <button
              onClick={onBackToLanding}
              className="flex items-center gap-1.5 text-white/50 hover:text-white text-sm transition-colors"
            >
              <ArrowLeft size={15} />
              <span className="hidden sm:inline">{language === 'es' ? 'Inicio' : 'Home'}</span>
            </button>
          )}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center shadow"
              style={{ background: 'linear-gradient(135deg, #c9a227, #f0c842)' }}>
              <Shield size={15} className="text-slate-900" />
            </div>
            <span className="text-white font-bold text-base tracking-tight">
              Insure<span style={{ color: '#c9a227' }}>Sites</span>
            </span>
          </div>
        </div>

        {/* Right: controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass text-white/70 hover:text-white text-xs font-semibold transition-all"
          >
            <Globe size={13} />
            <span className="uppercase">{language}</span>
          </button>

          <div className="flex items-center gap-2 text-white/50">
            <Sun size={13} />
            <Switch checked={darkMode} onChange={setDarkMode} />
            <Moon size={13} />
          </div>
        </div>
      </div>
    </motion.header>
  )
}
