import { Frame } from '../kit'
import { anchor } from '../anchor'
import { MATHS } from './maths'
import { SCIENCE } from './science'
import { WORLD } from './world'
import { LIFE } from './life'
import { MATTER } from './matter'
import { SHAPES } from './shapes'
import { PLACES } from './places'

const EXPLORERS = { ...MATHS, ...SCIENCE, ...WORLD, ...LIFE, ...MATTER, ...SHAPES, ...PLACES }

// A live model. Notes use one with explore('name', title, caption).
export default function Explorer({ b }) {
  const Model = EXPLORERS[b.name]
  return Model ? <Frame live={anchor(b.title)} title={b.title} caption={b.caption}><Model /></Frame> : null
}
