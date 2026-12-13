/** dsh-i-have-adhd — browser half: one persistent composer chip. */
window.__ModuleLoader__.load({
  id: 'dsh-i-have-adhd',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'i-have-adhd'
    const SLOT = 'conversation.input.left'
    const CSS_TAG = 'dsh-i-have-adhd/chip.css'
    const en = {
      chip: {
        on: {
          aria: 'ADHD output style is on. Activate to turn it off.',
          title: 'ADHD output style is on — click, or press Delete, to turn it off',
        },
        exitFailed: 'Could not turn the style off',
      },
    }
    const zh = {
      chip: {
        on: {
          aria: 'ADHD 输出风格已开启，点击可关闭。',
          title: 'ADHD 输出风格已开启 — 点击或按 Delete 关闭',
        },
        exitFailed: '关闭失败',
      },
    }
    const CSS = `
.dsh-adhd-chip{display:inline-flex;align-items:center;gap:4px;height:28px;min-width:34px;padding:0 8px;border:none;
  border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-state-business-tertiary);
  color:var(--dsw-alias-state-business-primary);font-size:13px;font-weight:500;line-height:20px;cursor:pointer}
.dsh-adhd-chip:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-state-business-tertiary),var(--dsw-alias-state-business-primary) 6%)}
.dsh-adhd-chip:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
.dsh-adhd-chip:disabled{opacity:.6;cursor:default}
.dsh-adhd-glyph{display:inline-flex;flex:none;width:14px;height:14px}
.dsh-adhd-close{display:none}
.dsh-adhd-chip:hover:not(:disabled) .dsh-adhd-mark,.dsh-adhd-chip:focus-visible .dsh-adhd-mark{display:none}
.dsh-adhd-chip:hover:not(:disabled) .dsh-adhd-close,.dsh-adhd-chip:focus-visible .dsh-adhd-close{display:inline-flex}
.dsh-adhd-error{color:var(--dsw-alias-state-error-primary);font-size:12px;line-height:18px}`

    function Mark() {
      return h('svg', { viewBox: '0 0 16 16', width: 14, height: 14, fill: 'currentColor' },
        h('circle', { cx: 4, cy: 8, r: 2 }), h('circle', { cx: 12, cy: 4, r: 1.8 }), h('circle', { cx: 12, cy: 12, r: 1.8 }),
        h('rect', { x: 4, y: 7.2, width: 8, height: 1.6 }),
        h('rect', { x: 7.6, y: 5.2, width: 4.6, height: 1.4, transform: 'rotate(-26 7.6 5.2)' }),
        h('rect', { x: 7.6, y: 9.4, width: 4.6, height: 1.4, transform: 'rotate(26 7.6 9.4)' }))
    }
    function Close() {
      return h('svg', { viewBox: '0 0 16 16', width: 14, height: 14, fill: 'currentColor' }, h('path', {
        d: 'M8 1.4a6.6 6.6 0 1 0 0 13.2A6.6 6.6 0 0 0 8 1.4Zm0 1.5a5.1 5.1 0 1 1 0 10.2 5.1 5.1 0 0 1 0-10.2Zm-2.2 2.3a.8.8 0 0 0-.6 1.3L6.9 8l-1.7 1.7a.8.8 0 0 0 1.1 1.1L8 9.1l1.7 1.7a.8.8 0 0 0 1.1-1.1L9.1 8l1.7-1.7a.8.8 0 0 0-1.1-1.1L8 6.9 6.3 5.2a.8.8 0 0 0-.5-.2Z',
      }))
    }

    function AdhdChip({ useProjection, t, turnOff }) {
      const view = useProjection(NS)
      const [leaving, setLeaving] = React.useState(false)
      const [error, setError] = React.useState(null)
      const alive = React.useRef(true)
      React.useEffect(() => {
        alive.current = true
        return () => { alive.current = false }
      }, [])
      if (view === undefined || view === null || view.active !== true) return null
      const stop = () => {
        if (leaving) return
        setLeaving(true)
        setError(null)
        turnOff().then(
          (failure) => { if (alive.current) { setLeaving(false); setError(failure) } },
          (reason) => { if (alive.current) { setLeaving(false); setError(reason instanceof Error ? reason.message : String(reason)) } },
        )
      }
      const onKeyDown = (event) => {
        if (event.key === 'Delete' || event.key === 'Backspace') {
          event.preventDefault()
          stop()
        }
      }
      return h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '6px' } },
        h('button', {
          type: 'button', className: 'dsh-adhd-chip', 'aria-label': t('chip.on.aria'),
          'aria-pressed': true, 'aria-keyshortcuts': 'Delete', title: t('chip.on.title'),
          disabled: leaving, onClick: stop, onKeyDown,
        },
          h('span', { className: 'dsh-adhd-glyph dsh-adhd-mark', 'aria-hidden': true }, h(Mark)),
          h('span', { className: 'dsh-adhd-glyph dsh-adhd-close', 'aria-hidden': true }, h(Close)),
          '/' + NS),
        error === null ? null : h('span', { className: 'dsh-adhd-error', role: 'status', title: error }, t('chip.exitFailed')))
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote.commands'],
      apply(ctx) {
        ctx.effect(() => {
          if (typeof document === 'undefined' || document.head === undefined) return () => {}
          const selector = `style[data-plugin-css=${JSON.stringify(CSS_TAG)}]`
          if (document.querySelector(selector) !== null) return () => {}
          const tag = document.createElement('style')
          tag.dataset.plugin = 'dsh-i-have-adhd'
          tag.dataset.pluginCss = CSS_TAG
          tag.textContent = CSS
          document.head.appendChild(tag)
          return () => { tag.remove() }
        }, 'dsh-i-have-adhd: chip styles')
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'dsh-i-have-adhd: dictionaries')
        const t = ctx.locale.bind(NS)
        ctx.slots.inject(SLOT, () => ctx.slots.register({
          name: SLOT, id: NS, order: 5, locale: NS,
          inject: (sessionId) => ({ turnOff: async () => {
            const result = await ctx.remote.commands.execute(sessionId, `/${NS} off`, [])
            if (!result.ok) return `${result.error.message} (${result.error.code})`
            if (result.value === undefined) return `unknown command: /${NS} off`
            return null
          } }),
        }, AdhdChip))
      },
    }
  },
})
