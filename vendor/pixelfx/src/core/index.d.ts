// Types for the parts of pixelfx's core the mod uses (not part of pixelfx).
export type PixelFrame = { w: number; h: number; ox: number; oy: number; color: Uint32Array; light: Uint32Array }
export type PixelFx = { update(dt: number): void; draw(frame: PixelFrame, layer?: 'front' | 'back'): void; stop(): void; done(): boolean }
export function createFrame(w: number, h: number, ox?: number, oy?: number): PixelFrame
export function clearFrame(frame: PixelFrame): PixelFrame
export function createFx(mod: object, options?: Record<string, unknown>): PixelFx
