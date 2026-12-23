import { EARTH } from './figuresEarth'
import { SCIENCE } from './figuresScience'
import { MATHS } from './figuresMaths'

// name: [height, drawing]. Notes use them with fig('name', title, caption).
export default { ...EARTH, ...SCIENCE, ...MATHS }
