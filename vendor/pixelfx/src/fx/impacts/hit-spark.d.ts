// Types for one pixelfx effect module, as the mod uses it (not part of pixelfx).
export const meta: { name: string; size: [number, number]; origin: [number, number]; duration: number; loop: boolean; options?: Record<string, unknown> }
export function create(options: Record<string, unknown>): object
