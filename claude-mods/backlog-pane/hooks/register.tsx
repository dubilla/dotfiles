import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Backlog } from '../types'

const PANE = 'backlog'
const FILE = 'backlog.md'

const backlog = atom(
  { plugin: 'backlog-pane', key: 'backlog' } as const,
  { text: '', mtimeMs: 0, isMissing: true },
  { shape: 'backlog-1' },
)

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'backlog',
      description: 'Show backlog.md in a pane beside the chat',
    })

    const refresh = async () => {
      const stat = await $.fs.stat(FILE).catch(() => undefined)
      const current = await read($, backlog)
      if (stat === undefined) {
        if (!current.isMissing) await update($, backlog, () => ({ text: '', mtimeMs: 0, isMissing: true }))
        return
      }
      if (!current.isMissing && stat.mtimeMs === current.mtimeMs) return
      const text = await $.fs.read(FILE)
      const loaded: Backlog = { text, mtimeMs: stat.mtimeMs, isMissing: false }
      await update($, backlog, () => loaded)
    }

    await refresh()
    $.clock.every(1500, refresh)

    if (!(await read($, backlog)).isMissing) void $.ui.open({ id: PANE, title: 'Backlog' })

    return next(e)
  })

  on('command.run', { command: 'backlog' }, async $ => {
    await $.ui.open({ id: PANE, title: 'Backlog' })

    return { text: 'Backlog pane opened.' }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text, Markdown } = $.ui.resolve(e)
    const { text, isMissing } = await read($, backlog)

    return (
      <Box flexDirection="column">
        {isMissing ? <Text dimColor>No {FILE} in this project.</Text> : <Markdown text={text} />}
      </Box>
    )
  })
}
