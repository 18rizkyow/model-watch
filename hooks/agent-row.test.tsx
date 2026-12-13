import { expect, test } from 'claude-code/testing'

test('background task rows lead with the model name', async ($, on) => {
  const labels: string[] = []
  on('ui.render', ($, e) => {
    labels.push((e.props as { label: string }).label)
    const { Box } = $.ui.resolve(e)
    return <Box />
  })

  const cases = [
    ['claude-sonnet-5-5', 'Reading files', 'Sonnet 5.5 · Reading files'],
    ['claude-sonnet-5-5', '', 'Sonnet 5.5'],
    ['claude-sonnet-5-5', 'Sonnet 5.5 · Reading files', 'Sonnet 5.5 · Reading files'],
    ['haiku', 'Reading files', 'Haiku · Reading files'],
    [undefined, 'Reading files', 'Reading files'],
  ] as const

  for (const surface of ['terminal', 'desktop'] as const) {
    for (const [model, label, want] of cases) {
      const ui = await $.ui.mount({
        plugin: 'model-watch',
        surface,
        component: 'AgentRow',
        requestId: 'a1',
        props: { id: 'a1', model, label } as never,
      })
      expect(labels.at(-1)).toBe(want)
      await ui.unmount()
    }
  }
})
