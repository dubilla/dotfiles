export type Backlog = { text: string; mtimeMs: number; isMissing: boolean }

declare module 'claude-code' {
  interface PluginState {
    'backlog-pane': { backlog: Shaped<Backlog> }
  }
}
