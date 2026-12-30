import type { ReactNode } from 'react'
import type { HoloEffect } from './lib'

export interface DemoCard {
  effect: HoloEffect
  label: string
  name: string
  text: string
  frame: string
  sky: [string, string]
  art: ReactNode
}

const star = (cx: number, cy: number, r: number, n = 4, k = 0.35) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const d = i % 2 ? r * k : r
    const a = (i * Math.PI) / n
    return `${(cx + Math.sin(a) * d).toFixed(1)},${(cy - Math.cos(a) * d).toFixed(1)}`
  }).join(' ')

// All the drawings are original: a 250 x 170 scene for each foil.
export const CARDS: DemoCard[] = [
  { effect: 'standard', label: 'Standard', name: 'Cristal', text: 'Pousse d’un millimètre par siècle. Il n’est pas pressé.', frame: '#ffd84a', sky: ['#1c1450', '#4b38b8'],
    art: <><path d="M125 14l50 52-50 90-50-90z" fill="#58d6ff" /><path d="M125 14l50 52-50 18z" fill="#b8f4ff" /><path d="M125 84l50-18-50 90z" fill="#2486d6" /><path d="M48 92l22 24-22 40-22-40zM204 80l26 28-26 48-26-48z" fill="#7d8cff" /></> },
  { effect: 'cosmos', label: 'Cosmos', name: 'Comète', text: 'Repasse tous les 76 ans et oublie toujours ses clés.', frame: '#5cc8ff', sky: ['#050a2c', '#23358f'],
    art: <><path d="M190 44L12 128l34 22z" fill="#4b7bff" /><path d="M190 44L40 122l26 18z" fill="#a5d3ff" /><circle cx="186" cy="50" r="27" fill="#fff4c4" /><circle cx="178" cy="44" r="7" fill="#e9c877" /><circle cx="194" cy="60" r="5" fill="#e9c877" /></> },
  { effect: 'galaxy', label: 'Galaxie', name: 'Planète', text: 'Ses anneaux sont faits de chaussettes perdues.', frame: '#b06bff', sky: ['#16063c', '#5a1f9e'],
    art: <><path d="M28 118C70 150 200 96 224 48" stroke="#ffc46b" strokeWidth="13" fill="none" /><circle cx="125" cy="85" r="52" fill="#ff6fae" /><path d="M76 68c30 12 66 10 96-6M75 98c34 10 66 8 98-8" stroke="#c93c86" strokeWidth="9" fill="none" /><path d="M224 48C206 28 60 70 28 118" stroke="#ffe0a6" strokeWidth="13" fill="none" strokeDasharray="70 90 200" /></> },
  { effect: 'reverse', label: 'Reverse', name: 'Phare', text: 'Brille surtout sur les bords, pour ne gêner personne.', frame: '#c3ccd6', sky: ['#1d3c5e', '#6fa8c8'],
    art: <><path d="M125 48L0 12v66zM125 48L250 12v66z" fill="#ffe9a0" opacity=".75" /><path d="M108 62h34l10 92H98z" fill="#fff" /><path d="M105 90h40l3 24h-46zM100 138h50l2 16H98z" fill="#e5484d" /><path d="M106 36h38v26h-38z" fill="#ffd84a" /><path d="M125 14l25 22h-50z" fill="#24364a" /><path d="M0 170v-22q30-14 62 0t62 0 62 0 64 0v22z" fill="#123a5a" /></> },
  { effect: 'vintage', label: 'Vintage', name: 'Vinyle', text: 'Craque un peu. C’est voulu, enfin on croit.', frame: '#d79a4a', sky: ['#4a2410', '#b5652a'],
    art: <><circle cx="125" cy="85" r="70" fill="#1e1410" />{[60, 50, 40].map((r) => <circle key={r} cx="125" cy="85" r={r} fill="none" stroke="#51382c" strokeWidth="2.5" />)}<circle cx="125" cy="85" r="26" fill="#f2b04c" /><circle cx="125" cy="85" r="5" fill="#1e1410" /><path d="M214 18v66l-34 34" stroke="#f6e2c0" strokeWidth="8" fill="none" strokeLinecap="round" /></> },
  { effect: 'legendary', label: 'Légendaire', name: 'Couronne', text: 'Trop lourde pour la porter. Trop belle pour la poser.', frame: '#f4c430', sky: ['#5a1220', '#b32a3e'],
    art: <><path d="M52 128L40 48l44 34 41-60 41 60 44-34-12 80z" fill="#ffcb3d" /><path d="M52 128h146v20H52z" fill="#d18e12" /><circle cx="125" cy="108" r="12" fill="#e5304e" /><circle cx="82" cy="112" r="8" fill="#35b6e8" /><circle cx="168" cy="112" r="8" fill="#35b6e8" /></> },
  { effect: 'radiant', label: 'Radieux', name: 'Soleil', text: 'Ne le regardez pas en face. La carte, oui.', frame: '#ff8a3d', sky: ['#a42a1c', '#ff8a3d'],
    art: <><polygon points={star(125, 85, 78, 12, 0.72)} fill="#ffc53d" /><circle cx="125" cy="85" r="44" fill="#fff0b8" /><path d="M108 82h1M141 82h1" stroke="#a4521c" strokeWidth="9" strokeLinecap="round" /><path d="M110 98q15 13 30 0" stroke="#a4521c" strokeWidth="5" fill="none" strokeLinecap="round" /></> },
  { effect: 'prism', label: 'Prisme', name: 'Volcan', text: 'Éruption prévue mardi, reportée pour raison de santé.', frame: '#ff5a6e', sky: ['#43145c', '#ff8a6b'],
    art: <><path d="M104 62q-8-40 21-48 29 8 21 48z" fill="#ffb347" /><path d="M98 58h54l66 112H32z" fill="#4a2b45" /><path d="M98 58h54l12 20-17 26-14-18-13 40-13-34-22-4z" fill="#ff5a3c" /><circle cx="70" cy="34" r="6" fill="#ff8a3d" /><circle cx="186" cy="28" r="8" fill="#ffb347" /></> },
  { effect: 'rainbow', label: 'Arc-en-ciel', name: 'Méduse', text: 'Flotte sans but précis. Un modèle pour nous tous.', frame: '#ff9ecb', sky: ['#123a6e', '#3f9fc4'],
    art: <><path d="M88 88q-14 26 2 72M112 90q-10 30 2 74M138 90q12 30-2 74M162 88q14 26-2 72" stroke="#ffc2e2" strokeWidth="7" fill="none" strokeLinecap="round" /><path d="M64 92q0-72 61-72t61 72q-15 12-30 0-15 12-31 0-16 12-31 0-15 12-30 0z" fill="#ff8ac4" /><path d="M84 66q6-26 32-30" stroke="#ffe0f0" strokeWidth="8" fill="none" strokeLinecap="round" /></> },
]

/** The artwork of the demo cards, in % from each edge. */
export const ART = { top: 13.5, right: 6.7, bottom: 38, left: 6.7 }

export function CardFace({ card }: { card: DemoCard }) {
  const id = `sky-${card.effect}`
  return (
    <svg viewBox="0 0 300 420" width="100%" height="100%" role="img" aria-label={`Carte ${card.name}`}>
      <defs><linearGradient id={id} x2="0" y2="1"><stop stopColor={card.sky[0]} /><stop offset="1" stopColor={card.sky[1]} /></linearGradient></defs>
      <rect width="300" height="420" fill={card.frame} />
      <rect x="10" y="10" width="280" height="400" rx="7" fill="#3b2f70" />
      <text x="20" y="43" fill="#fff" fontFamily="'Titan One', sans-serif" fontSize="25">{card.name}</text>
      <svg x="20" y="56.7" width="260" height="203.7" viewBox="0 0 250 170" preserveAspectRatio="xMidYMid slice">
        <rect x="-20" y="-20" width="300" height="220" fill={`url(#${id})`} />
        {[[22, 26], [212, 140], [60, 148], [228, 74], [96, 16], [16, 82]].map(([x, y]) => <polygon key={x} points={star(x, y, 6)} fill="#fff" opacity=".8" />)}
        {card.art}
      </svg>
      <foreignObject x="20" y="272" width="260" height="126"><p style={{ margin: 0, textAlign: 'left', color: '#fff', font: "400 19px/1.35 'Bricolage Grotesque', sans-serif" }}>{card.text}</p></foreignObject>
    </svg>
  )
}
