export const palettes = [
  {
    id: 'navy-trust',
    nameKey: 'navyTrust.name',
    descriptionKey: 'navyTrust.description',
    vars: {
      '--color-primary': '#1e3a5f',
      '--color-primary-light': '#2a5298',
      '--color-primary-dark': '#0f1e33',
      '--color-secondary': '#c9a227',
      '--color-secondary-light': '#f0c842',
      '--color-bg-alt': '#f0f4f8',
      '--color-text': '#2c3e50',
      '--color-text-light': '#627d98',
    },
    preview: ['#1e3a5f', '#c9a227', '#f0f4f8'],
  },
  {
    id: 'forest-growth',
    nameKey: 'forestGrowth.name',
    descriptionKey: 'forestGrowth.description',
    vars: {
      '--color-primary': '#2d5a3d',
      '--color-primary-light': '#3d7a52',
      '--color-primary-dark': '#1a3626',
      '--color-secondary': '#e8b923',
      '--color-secondary-light': '#f5d050',
      '--color-bg-alt': '#f2fcf5',
      '--color-text': '#1a1a1a',
      '--color-text-light': '#5c5c5c',
    },
    preview: ['#2d5a3d', '#e8b923', '#f2fcf5'],
  },
  {
    id: 'crimson-energy',
    nameKey: 'crimsonEnergy.name',
    descriptionKey: 'crimsonEnergy.description',
    vars: {
      '--color-primary': '#8b0000',
      '--color-primary-light': '#b91c1c',
      '--color-primary-dark': '#5c0000',
      '--color-secondary': '#ff6b35',
      '--color-secondary-light': '#ff8c5a',
      '--color-bg-alt': '#fef2f2',
      '--color-text': '#1a1a1a',
      '--color-text-light': '#4a4a4a',
    },
    preview: ['#8b0000', '#ff6b35', '#fef2f2'],
  },
  {
    id: 'slate-modern',
    nameKey: 'slateModern.name',
    descriptionKey: 'slateModern.description',
    vars: {
      '--color-primary': '#475569',
      '--color-primary-light': '#64748b',
      '--color-primary-dark': '#1e293b',
      '--color-secondary': '#0ea5e9',
      '--color-secondary-light': '#38bdf8',
      '--color-bg-alt': '#f1f5f9',
      '--color-text': '#0f172a',
      '--color-text-light': '#475569',
    },
    preview: ['#475569', '#0ea5e9', '#f1f5f9'],
  },
  {
    id: 'royal-legacy',
    nameKey: 'royalLegacy.name',
    descriptionKey: 'royalLegacy.description',
    vars: {
      '--color-primary': '#4c1d95',
      '--color-primary-light': '#6d28d9',
      '--color-primary-dark': '#2e1065',
      '--color-secondary': '#d4af37',
      '--color-secondary-light': '#f0cc5e',
      '--color-bg-alt': '#faf5ff',
      '--color-text': '#1e1b4b',
      '--color-text-light': '#4c4b5c',
    },
    preview: ['#4c1d95', '#d4af37', '#faf5ff'],
  },
]

export function applyPalette(paletteId) {
  const palette = palettes.find((p) => p.id === paletteId)
  if (!palette) return
  const root = document.documentElement
  Object.entries(palette.vars).forEach(([key, val]) => {
    root.style.setProperty(key, val)
  })
}
