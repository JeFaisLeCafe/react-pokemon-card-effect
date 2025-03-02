import { useState } from 'react'
import './App.css'
import { HoloCard } from './lib/components/HoloCard'
import { HoloEffectType } from './lib/types'

// Sample Pokémon card images
const POKEMON_CARDS = [
  {
    id: 1,
    name: 'Charizard',
    image: 'https://assets.pokemon.com/assets/cms2/img/cards/web/SM12/SM12_EN_3.png',
    effect: HoloEffectType.COSMOS,
  },
  {
    id: 2,
    name: 'Pikachu',
    image: 'https://assets.pokemon.com/assets/cms2/img/cards/web/SM9/SM9_EN_33.png',
    effect: HoloEffectType.GALAXY,
  },
  {
    id: 3,
    name: 'Mewtwo',
    image: 'https://assets.pokemon.com/assets/cms2/img/cards/web/SM12/SM12_EN_75.png',
    effect: HoloEffectType.LEGENDARY,
  },
  {
    id: 4,
    name: 'Eevee',
    image: 'https://assets.pokemon.com/assets/cms2/img/cards/web/SM9/SM9_EN_155.png',
    effect: HoloEffectType.RAINBOW,
  },
  {
    id: 5,
    name: 'Gengar',
    image: 'https://assets.pokemon.com/assets/cms2/img/cards/web/SM12/SM12_EN_70.png',
    effect: HoloEffectType.PRISM,
  },
  {
    id: 6,
    name: 'Snorlax',
    image: 'https://assets.pokemon.com/assets/cms2/img/cards/web/SM10/SM10_EN_173.png',
    effect: HoloEffectType.REVERSE,
  },
  {
    id: 7,
    name: 'Mew',
    image: 'https://assets.pokemon.com/assets/cms2/img/cards/web/SM12/SM12_EN_76.png',
    effect: HoloEffectType.RADIANT,
  },
  {
    id: 8,
    name: 'Jigglypuff',
    image: 'https://assets.pokemon.com/assets/cms2/img/cards/web/SM9/SM9_EN_135.png',
    effect: HoloEffectType.VINTAGE,
  },
  {
    id: 9,
    name: 'Bulbasaur',
    image: 'https://assets.pokemon.com/assets/cms2/img/cards/web/SM9/SM9_EN_1.png',
    effect: HoloEffectType.STANDARD,
  },
]

function App() {
  const [selectedEffect, setSelectedEffect] = useState<HoloEffectType | 'all'>('all')
  const [enableGyroscope, setEnableGyroscope] = useState(false)

  // Filter cards based on selected effect
  const filteredCards = selectedEffect === 'all'
    ? POKEMON_CARDS
    : POKEMON_CARDS.filter(card => card.effect === selectedEffect)

  return (
    <div className="app">
      <header className="app-header">
        <h1>Pokémon Card Holographic Effects</h1>
        <p>Hover over the cards to see the holographic effects in action!</p>
      </header>

      <div className="controls">
        <div className="effect-selector">
          <label htmlFor="effect-select">Select Effect: </label>
          <select
            id="effect-select"
            value={selectedEffect}
            onChange={(e) => setSelectedEffect(e.target.value as HoloEffectType | 'all')}
          >
            <option value="all">All Effects</option>
            {Object.values(HoloEffectType).map((effect) => (
              <option key={effect} value={effect}>
                {effect.charAt(0).toUpperCase() + effect.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="gyroscope-toggle">
          <label htmlFor="gyroscope-checkbox">
            <input
              id="gyroscope-checkbox"
              type="checkbox"
              checked={enableGyroscope}
              onChange={() => setEnableGyroscope(!enableGyroscope)}
            />
            Enable Gyroscope (for mobile devices)
          </label>
        </div>
      </div>

      <div className="card-grid">
        {filteredCards.map((card) => (
          <div key={card.id} className="card-container">
            <HoloCard
              cardImage={card.image}
              effectType={card.effect}
              enableGyroscope={enableGyroscope}
              width={240}
              height={336}
            />
            <div className="card-info">
              <h3>{card.name}</h3>
              <p>Effect: {card.effect}</p>
            </div>
          </div>
        ))}
      </div>

      <footer className="app-footer">
        <p>
          Created with React & TypeScript. Inspired by{' '}
          <a href="https://poke-holo.simey.me/" target="_blank" rel="noopener noreferrer">
            poke-holo.simey.me
          </a>
        </p>
      </footer>
    </div>
  )
}

export default App
