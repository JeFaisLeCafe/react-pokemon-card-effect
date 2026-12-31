import { useEffect, useState } from 'react'
import { HoloCard, type HoloFoilArea } from './lib'
import './lib/styles.css'
import { ART, CARDS, CardFace } from './cards'

const AREAS: [HoloFoilArea, string][] = [['full', 'Toute la carte'], ['art', 'Le dessin'], ['frame', 'Le tour']]

function askMotion() {
  const ask = (window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> } | undefined)?.requestPermission
  return ask ? ask().catch(() => 'denied') : Promise.resolve('granted')
}

export default function App() {
  const [index, setIndex] = useState(0)
  const [area, setArea] = useState<HoloFoilArea>('full')
  const [intensity, setIntensity] = useState(1)
  const [tilt, setTilt] = useState(14)
  const [image, setImage] = useState<string>()
  const [gyro, setGyro] = useState(false)
  const [note, setNote] = useState('')
  const card = CARDS[index]
  const touch = window.matchMedia('(hover: none)').matches

  useEffect(() => () => { if (image) URL.revokeObjectURL(image) }, [image])

  const code = [
    "import { HoloCard } from 'react-pokemon-card-effect'",
    "import 'react-pokemon-card-effect/styles.css'",
    '',
    '<HoloCard',
    '  cardImage="/ma-carte.png"',
    '  alt="Ma carte"',
    `  effectType="${card.effect}"`,
    ...(area !== 'full' ? [`  foilArea="${area}"`] : []),
    ...(intensity !== 1 ? [`  intensity={${intensity}}`] : []),
    ...(tilt !== 14 ? [`  maxRotation={${tilt}}`] : []),
    '/>',
  ].join('\n')

  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setNote('Code copié.') } catch { setNote('Copie impossible ici : sélectionnez le code à la main.') }
  }
  const pick = (file?: File) => { if (file?.type.startsWith('image/')) setImage(URL.createObjectURL(file)) }

  return (
    <div className="page" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files[0]) }}>
      <header>
        <a href="https://pesoury.fr/">pesoury.fr</a>
        <h1>Cartes holo</h1>
        <p>Neuf effets brillants pour vos cartes, dans un composant React. Passez la souris ou le doigt dessus.</p>
      </header>

      <main className="atelier">
        <div className="scene">
          <HoloCard key={`${card.effect}${image ?? ''}`} width="min(100%, 390px)" effectType={card.effect} intensity={intensity} foilArea={area} artWindow={ART} maxRotation={tilt} enableGyroscope={gyro} autoPlay={!gyro} cardImage={image} alt="Votre image">
            {!image && <CardFace card={card} />}
          </HoloCard>
        </div>

        <div className="reglages">
          <div className="choix" role="group" aria-label="Effet">
            {CARDS.map((c, i) => (
              <button key={c.effect} aria-pressed={i === index} onClick={() => setIndex(i)}>{c.label}</button>
            ))}
          </div>
          <div className="choix" role="group" aria-label="Zone brillante">
            {AREAS.map(([a, label]) => <button key={a} aria-pressed={a === area} onClick={() => setArea(a)}>{label}</button>)}
          </div>
          <label>Brillance<input type="range" min="0" max="1.5" step="0.1" value={intensity} onInput={(e) => setIntensity(+e.currentTarget.value)} onChange={() => {}} /></label>
          <label>Inclinaison<input type="range" min="0" max="30" value={tilt} onInput={(e) => setTilt(+e.currentTarget.value)} onChange={() => {}} /></label>
          <div className="choix">
            <label className="fichier">Essayer avec votre image<input type="file" accept="image/*" onChange={(e) => pick(e.currentTarget.files?.[0])} /></label>
            {image && <button onClick={() => setImage(undefined)}>Retirer l’image</button>}
            {touch && !gyro && <button onClick={async () => { const ok = (await askMotion()) === 'granted'; setGyro(ok); if (!ok) setNote('Le téléphone a refusé l’accès au mouvement.') }}>Incliner avec le téléphone</button>}
          </div>
          <pre><code>{code}</code></pre>
          <div className="choix"><button className="plein" onClick={copy}>Copier le code</button><span role="status">{note}</span></div>
        </div>
      </main>

      <section>
        <h2>Les neuf effets</h2>
        <ul>
          {CARDS.map((c, i) => (
            <li key={c.effect}>
              <HoloCard width="100%" effectType={c.effect} foilArea={c.effect === 'reverse' ? 'frame' : 'full'} artWindow={ART} onClick={() => { setIndex(i); setImage(undefined); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                <CardFace card={c} />
              </HoloCard>
              <span>{c.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer>
        <p>Le composant est <a href="https://www.npmjs.com/package/react-pokemon-card-effect">sur npm</a> et son code <a href="https://github.com/JeFaisLeCafe/react-pokemon-card-effect">sur GitHub</a>. L’idée vient de <a href="https://poke-holo.simey.me/">poke-holo.simey.me</a>, les effets et les dessins sont refaits de zéro.</p>
      </footer>
    </div>
  )
}
