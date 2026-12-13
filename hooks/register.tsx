import type { Register } from 'claude-code'

// Puts the model name at the start of each row in Claude's Background tasks list.

const modelName = (id: string): string => {
  const m = /(fable|mythos|opus|sonnet|haiku)-(\d+)(?:-(\d{1,2})(?!\d))?/i.exec(id)
  const [, family = '', major = '', minor] = m ?? []
  if (!family) {
    // A bare alias such as 'sonnet' has no version to show.
    if (/^(fable|mythos|opus|sonnet|haiku)$/i.test(id)) return id.charAt(0).toUpperCase() + id.slice(1).toLowerCase()
    return id.replace(/^claude-/, '').replace(/\[.*\]$/, '') || 'unknown model'
  }
  return `${family.charAt(0).toUpperCase()}${family.slice(1).toLowerCase()} ${major}${minor ? '.' + minor : ''}`
}

export const register: Register = on => {
  // The model goes first, so a narrow row keeps it.
  on('ui.render', { component: 'AgentRow' }, ($, e, next) => {
    if (!e.props.model) return next(e)
    const model = modelName(e.props.model)
    const { label } = e.props
    if (label.startsWith(model)) return next(e)
    return next({ ...e, props: { ...e.props, label: label ? `${model} · ${label}` : model } })
  })
}
