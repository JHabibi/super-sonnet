export type Level = 'low' | 'medium' | 'high' | 'xhigh' | 'max' | 'ultra'

declare module 'claude-code' {
  interface PluginState {
    'super-sonnet': {
      level: Level
      kioken: boolean
      // The subagents running now, oldest first, each by its agent id.
      agents: string[]
      // True while buds may be on screen: the sprite's box widens for them.
      wide: boolean
    }
  }
}
