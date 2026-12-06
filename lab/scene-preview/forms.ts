// Every form at once, for a side-by-side with the Pixi.js grid: writes forms.json.
import { writeFileSync } from 'node:fs'
import { type Level, scene } from '../../hooks/scene'
const LEVELS: Level[] = ['low', 'medium', 'high', 'xhigh', 'max', 'ultra']
const INK: Record<Level, string> = { low: '#8c8c8c', medium: '#e9cf7a', high: '#ffc81a', xhigh: '#ffc81a', max: '#39beff', ultra: '#ff3355' }
const LABEL: Record<Level, string> = { low: 'LOW', medium: 'MEDIUM', high: 'HIGH', xhigh: 'EXTRA', max: 'MAX', ultra: 'ULTRA' }
writeFileSync('forms.json', JSON.stringify(LEVELS.map(level => scene({ level, isWorking: true, now: 1000, buds: [], more: 0, wide: false, label: LABEL[level], ink: INK[level] }))))
