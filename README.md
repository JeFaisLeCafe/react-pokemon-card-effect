# React Pokémon Card Effect

Holographic foil for your cards, in one React component. Nine effects, plain CSS, no dependency.

**[Live demo](https://holo.pesoury.fr/)** · **[npm package](https://www.npmjs.com/package/react-pokemon-card-effect)**

## Install

```bash
npm install react-pokemon-card-effect
```

## Use

```tsx
import { HoloCard } from 'react-pokemon-card-effect'
import 'react-pokemon-card-effect/styles.css'

<HoloCard cardImage="/my-card.png" alt="My card" effectType="cosmos" />
```

Any markup works too: leave out `cardImage` and pass children.

## Effects

`standard`, `cosmos`, `galaxy`, `reverse`, `vintage`, `legendary`, `radiant`, `prism`, `rainbow`.
`HoloEffectType.COSMOS` still works if you prefer constants.

## Props

| Prop | Default | What it does |
|------|---------|--------------|
| `cardImage` | | Card image URL |
| `alt` | `''` | Text alternative of the image |
| `effectType` | `'standard'` | Which foil to use |
| `intensity` | `1` | Strength of the foil, from 0 to 1.5 |
| `foilArea` | `'full'` | `'full'`, `'art'` (artwork only) or `'frame'` (everything else) |
| `artWindow` | `{ top: 12, right: 8, bottom: 40, left: 8 }` | Position of the artwork, in % from each edge |
| `foilMask` | | Image whose opaque parts receive the foil |
| `maxRotation` | `14` | Maximum tilt in degrees, 0 for none |
| `autoPlay` | `false` | Moves gently until someone touches the card |
| `enableGyroscope` | `false` | Tilts with the phone |
| `gyroscopeSensitivity` | `5` | From 1 to 10 |
| `width`, `height` | `300`, 5:7 ratio | Size of the card |
| `className`, `style`, `children`, `onClick` | | As usual. With `onClick`, the card is a real button |

The tilt stops when the visitor asks for reduced motion.

## Hook

`useHoloEffect` writes the pointer position as CSS variables (`--holo-x`, `--holo-y`, `--holo-on`, `--holo-rx`, `--holo-ry`) on any element, without re-rendering it.

```tsx
const { ref, requestGyroscope } = useHoloEffect<HTMLDivElement>({ maxRotation: 10 })
```

On iOS, motion access needs a tap: call `requestGyroscope()` from a click handler.

## From 0.1 to 0.2

- Import `react-pokemon-card-effect/styles.css` instead of the file with a hash in its name.
- `useHoloEffect` no longer returns `rotateX`, `rotateY` and `isHovering`: read the CSS variables.
- The `HoloEffect` component is gone. `HoloEffect` is now the type of the effect names.

## Work on it

`npm run dev` starts the demo, `npm run build:lib` builds the package.

## Credits

Inspired by [poke-holo.simey.me](https://poke-holo.simey.me/). The effects and drawings here are written from scratch. MIT license.

## Releasing

- Every push to `main` puts the demo online with Vercel.
- To publish on npm: raise the version in `package.json`, push, then create a GitHub release with the matching tag (for example `v0.3.0`). GitHub Actions publishes the package.
