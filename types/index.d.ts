export type Level = 'low' | 'medium' | 'high' | 'xhigh' | 'max' | 'ultra'

declare module 'claude-code' {
  interface PluginState {
    'super-sonnet': { level: Level; kioken: boolean }
  }
}
