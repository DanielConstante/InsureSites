import { Layers, Palette, Settings, ShoppingCart } from 'lucide-react'
import { useBuilder } from '@/context/BuilderContext'
import { cn } from '@/lib/utils'
import { translations } from '@/lib/i18n'

const steps = [
  { icon: Layers, key: 'step1', label: 'Template' },
  { icon: Palette, key: 'step2', label: 'Colors' },
  { icon: Settings, key: 'step3', label: 'Customize' },
]

export default function StepSidebar({ children, onOpenOrder }) {
  const { activeStep, setActiveStep, language } = useBuilder()
  const t = translations[language].builder
  const isEs = language === 'es'

  return (
    <div className="flex flex-col h-full">
      {/* Step indicators */}
      <div className="p-4 border-b border-white/10">
        <div className="flex flex-col gap-1">
          {steps.map((step, i) => {
            const Icon = step.icon
            const isActive = activeStep === i
            const isDone = activeStep > i
            return (
              <button
                key={i}
                onClick={() => setActiveStep(i)}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 text-left',
                  isActive
                    ? 'bg-secondary/20 border border-secondary/40 text-white'
                    : isDone
                    ? 'text-white/70 hover:bg-white/5'
                    : 'text-white/40 hover:bg-white/5'
                )}
              >
                <div
                  className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                    isActive ? 'bg-secondary text-slate-900' : isDone ? 'bg-white/20 text-white' : 'bg-white/10 text-white/40'
                  )}
                >
                  {isDone ? '✓' : i + 1}
                </div>
                <span>{t[step.key]}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 overflow-y-auto p-4">{children}</div>

      {/* Place Order button */}
      <div className="p-4 border-t border-white/10">
        <button
          onClick={onOpenOrder}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-slate-900 transition-all duration-300 hover:-translate-y-0.5 shadow-lg"
          style={{ background: 'linear-gradient(135deg, var(--color-secondary), var(--color-secondary-light))' }}
        >
          <ShoppingCart size={18} />
          {isEs ? 'Solicitar Mi Sitio' : 'Place My Order'}
        </button>
        <p className="text-center text-xs mt-2" style={{ color: 'rgba(255,255,255,0.3)' }}>
          {isEs ? 'Nosotros lo construimos para ti' : 'We build it for you'}
        </p>
      </div>
    </div>
  )
}
