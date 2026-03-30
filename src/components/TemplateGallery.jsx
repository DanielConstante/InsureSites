import { Building2, TrendingUp, BookOpen, Heart, Zap, Clock, Check } from 'lucide-react'
import { useBuilder } from '@/context/BuilderContext'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { translations } from '@/lib/i18n'

const templatesData = {
  authority: {
    id: 'authority',
    icon: Building2,
    nameKey: 'authority.name',
    descriptionKey: 'authority.desc',
    bestForKey: 'authority.bestFor',
    featuresKey: ['authority.f1', 'authority.f2', 'authority.f3', 'authority.f4'],
    gradient: 'from-blue-600 to-blue-900',
  },
  climber: {
    id: 'climber',
    icon: TrendingUp,
    nameKey: 'climber.name',
    descriptionKey: 'climber.desc',
    bestForKey: 'climber.bestFor',
    featuresKey: ['climber.f1', 'climber.f2', 'climber.f3', 'climber.f4'],
    gradient: 'from-orange-500 to-red-700',
  },
  educator: {
    id: 'educator',
    icon: BookOpen,
    nameKey: 'educator.name',
    descriptionKey: 'educator.desc',
    bestForKey: 'educator.bestFor',
    featuresKey: ['educator.f1', 'educator.f2', 'educator.f3', 'educator.f4'],
    gradient: 'from-violet-600 to-purple-900',
  },
  community: {
    id: 'community',
    icon: Heart,
    nameKey: 'community.name',
    descriptionKey: 'community.desc',
    bestForKey: 'community.bestFor',
    featuresKey: ['community.f1', 'community.f2', 'community.f3', 'community.f4'],
    gradient: 'from-emerald-500 to-teal-800',
  },
  hustler: {
    id: 'hustler',
    icon: Zap,
    nameKey: 'hustler.name',
    descriptionKey: 'hustler.desc',
    bestForKey: 'hustler.bestFor',
    featuresKey: ['hustler.f1', 'hustler.f2', 'hustler.f3', 'hustler.f4'],
    gradient: 'from-amber-500 to-orange-700',
  },
  simplify: {
    id: 'simplify',
    icon: Clock,
    nameKey: 'simplify.name',
    descriptionKey: 'simplify.desc',
    bestForKey: 'simplify.bestFor',
    featuresKey: ['simplify.f1', 'simplify.f2', 'simplify.f3', 'simplify.f4'],
    gradient: 'from-cyan-500 to-blue-700',
  },
}

const templates = Object.values(templatesData)

export default function TemplateGallery() {
  const { selectedTemplate, setSelectedTemplate, language } = useBuilder()
  const t = translations[language].templates

  const getT = (key) => {
    const keys = key.split('.')
    let value = t
    for (const k of keys) value = value?.[k]
    return value || key
  }

  return (
    <div className="flex flex-col gap-3">
      {templates.map((tpl, i) => {
        const Icon = tpl.icon
        const isSelected = selectedTemplate === tpl.id
        return (
          <motion.button
            key={tpl.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            onClick={() => setSelectedTemplate(tpl.id)}
            className={cn(
              'w-full text-left rounded-2xl border transition-all duration-300 overflow-hidden group',
              isSelected
                ? 'border-secondary/60 shadow-[0_0_20px_rgba(201,162,39,0.3)]'
                : 'border-white/10 hover:border-white/30'
            )}
          >
            <div className={cn('bg-gradient-to-br p-4 flex items-center gap-3', tpl.gradient)}>
              <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center shrink-0">
                <Icon size={18} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-white font-semibold text-sm">{getT(tpl.nameKey)}</p>
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center">
                      <Check size={11} className="text-slate-900" />
                    </div>
                  )}
                </div>
                <p className="text-white/70 text-xs">{getT(tpl.descriptionKey)}</p>
              </div>
            </div>
            {isSelected && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-slate-800/60 px-4 py-3 border-t border-white/10"
              >
                <p className="text-xs text-secondary font-medium mb-2">{t.bestFor}: {getT(tpl.bestForKey)}</p>
                <div className="grid grid-cols-2 gap-1">
                  {tpl.featuresKey.map((f) => (
                    <span key={f} className="text-xs text-white/60 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-secondary/60 shrink-0" />
                      {getT(f)}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.button>
        )
      })}
    </div>
  )
}
