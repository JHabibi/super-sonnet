export type Level = 'low' | 'medium' | 'high' | 'xhigh' | 'max'

declare module 'claude-code' {
  interface PluginState {
    'super-saiyan-clawd': { level: Level }
  }
}
