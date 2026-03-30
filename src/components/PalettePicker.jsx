import { Check } from 'lucide-react'
import { palettes } from '@/lib/palettes'
import { useBuilder } from '@/context/BuilderContext'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { translations } from '@/lib/i18n'

export default function PalettePicker() {
  const { selectedPalette, setSelectedPalette, language } = useBuilder()
  const t = translations[language].palettes

  const getT = (key) => {
    const keys = key.split('.')
    let value = t
    for (const k of keys) value = value?.[k]
    return value || key
  }

  return (
    <div className="flex flex-col gap-3">
      {palettes.map((palette, i) => {
        const isSelected = selectedPalette === palette.id
        return (
          <motion.button
            key={palette.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            onClick={() => setSelectedPalette(palette.id)}
            className={cn(
              'w-full text-left p-4 rounded-2xl border transition-all duration-300',
              isSelected
                ? 'border-secondary/60 bg-white/10 shadow-[0_0_20px_rgba(201,162,39,0.2)]'
                : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8'
            )}
          >
            <div className="flex items-center gap-3">
              {/* Color swatches */}
              <div className="flex gap-1.5 shrink-0">
                {palette.preview.map((color, ci) => (
                  <div
                    key={ci}
                    className="w-5 h-8 rounded-md shadow-md"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold">{getT(palette.nameKey)}</p>
                <p className="text-white/50 text-xs">{getT(palette.descriptionKey)}</p>
              </div>
              {/* Check */}
              {isSelected && (
                <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <Check size={11} className="text-slate-900" />
                </div>
              )}
            </div>
          </motion.button>
        )
      })}
    </div>
  )
}
