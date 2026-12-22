import { Component, useEffect, useState, type CSSProperties } from 'react'
import { useReducedMotion } from '../reduced-motion'
import './Roll.css'

/**
 * Text that rolls when it changes. Only the part that differs moves: in
 * "$0.01 per 1,000" to "$0.0098 per 1,000", "$0.0" and " per 1,000" hold still
 * while the old digits slide up and out and the new ones rise in one by one.
 * Words move whole: "Checking calendars" to "Everyone can make it" rolls word
 * by word, and a change never splits a word.
 * The changing part eases to its new width, so the text after it moves with it.
 * For prices, counts in words, statuses and labels.
 */
export function Roll({ delay = 0, children, ...rest }: Omit<RollNowProps, 'reduced'> & {
  /** Hold the old text this many ms before rolling: a total that changes
   * after the row that caused it has landed, not on the same frame. */
  delay?: number
}) {
  const reduced = useReducedMotion()
  const [held, setHeld] = useState(children)
  if ((!delay || reduced) && held !== children) {
    setHeld(children)
  }
  useEffect(() => {
    if (!delay || reduced) return
    const id = setTimeout(() => setHeld(children), delay)
    return () => clearTimeout(id)
  }, [children, delay, reduced])
  return <RollNow {...rest} reduced={reduced}>{delay && !reduced ? held : children}</RollNow>
}

interface RollNowProps {
  children: string
  stagger?: number
  /** The side the text is pinned to. Found from the layout when left out: a
   * right-aligned value (text-align right, or last in a space-between or
   * flex-end row) changes against its right edge, so it never drifts. */
  align?: 'start' | 'end'
  /** 'roll' slides text up through the line, for numbers and inline text. 'fade'
   * crossfades in place with a small lift, for labels on buttons and other
   * controls, where a full roll shows two lines at once. */
  variant?: 'roll' | 'fade'
  className?: string
  style?: CSSProperties
  reduced: boolean
}

interface RollNowState {
  text: string
  head: number
  tail: number
  old: string
  key: number
  numeric: boolean
  side: 'start' | 'end'
}

class RollNow extends Component<RollNowProps, RollNowState> {
  private mid: HTMLSpanElement | null = null
  private root: HTMLSpanElement | null = null
  private fromWidth: number | null = null
  private clearTimer: ReturnType<typeof setTimeout> | null = null
  private widthTimer: ReturnType<typeof setTimeout> | null = null

  constructor(props: RollNowProps) {
    super(props)
    this.state = {
      text: props.children,
      head: 0,
      tail: 0,
      old: '',
      key: 0,
      numeric: true,
      side: props.align ?? 'start',
    }
  }

  private rootWidth = () => {
    if (!this.root || !this.mid) return 0
    const height = parseFloat(getComputedStyle(this.mid).height)
    const scale = height > 0 ? this.mid.getBoundingClientRect().height / height : 1
    return this.root.getBoundingClientRect().width / (scale || 1)
  }

  private measureSide = () => {
    if (this.props.align) {
      if (this.state.side !== this.props.align) this.setState({ side: this.props.align })
      return
    }
    const el = this.root
    if (!el?.parentElement) return
    let box: HTMLElement = el
    while (box.parentElement && box.parentElement.childElementCount === 1 && Math.abs(box.parentElement.getBoundingClientRect().width - box.getBoundingClientRect().width) < 1) {
      box = box.parentElement
    }
    const parent = box.parentElement
    if (!parent) return
    const p = getComputedStyle(parent)
    const flex = /flex/.test(p.display) && p.flexDirection.startsWith('row')
    const pushed = () => {
      const prev = box.previousElementSibling
      const r = box.getBoundingClientRect()
      const pr = parent.getBoundingClientRect()
      const flush = Math.abs(pr.right - parseFloat(p.paddingRight) - parseFloat(p.borderRightWidth) - r.right) < 1
      const slack = prev ? r.left - prev.getBoundingClientRect().right - (parseFloat(p.columnGap) || 0) : 0
      return flush && slack > 1
    }
    const end =
      /right|end/.test(getComputedStyle(el).textAlign) ||
      (flex && box === parent.lastElementChild && (/space-between|flex-end|^end/.test(p.justifyContent) || pushed()))
    const nextSide = end ? 'end' : 'start'
    if (this.state.side !== nextSide) this.setState({ side: nextSide })
  }

  private layoutWidth = () => {
    const { variant = 'roll', reduced } = this.props
    const { key } = this.state
    const el = this.mid
    const live = el?.querySelector<HTMLElement>('[data-live]')
    const out = el?.querySelector<HTMLElement>('[data-out]')
    if (!el || !live) return
    const width = (node: HTMLElement) => parseFloat(getComputedStyle(node).width) || 0
    const next = width(live)
    if (reduced || key === 0) {
      el.style.transition = 'none'
      el.style.width = `${next}px`
      this.fromWidth = null
      return
    }
    const affixes = this.rootWidth() - width(el)
    const previous = this.fromWidth
    this.fromWidth = null
    const start = previous === null ? (out ? width(out) : 0) : Math.max(0, previous - affixes)
    el.style.transition = 'none'
    el.style.width = `${start}px`
    void el.offsetWidth
    el.style.transition = ''
    if (variant === 'fade') {
      el.style.width = `${next}px`
      return
    }
    const widest = Math.max(next, start, out ? width(out) : 0)
    el.style.width = `${widest}px`
    if (widest === next) return
    if (this.widthTimer) clearTimeout(this.widthTimer)
    this.widthTimer = setTimeout(() => {
      el.style.width = `${next}px`
    }, 360)
  }

  componentDidMount() {
    this.measureSide()
    this.layoutWidth()
  }

  componentDidUpdate(prevProps: RollNowProps, prevState: RollNowState) {
    const { children, align, reduced } = this.props
    if (align !== prevProps.align) {
      this.measureSide()
    }
    if (children !== prevProps.children || reduced !== prevProps.reduced) {
      if (reduced) {
        if (this.clearTimer) clearTimeout(this.clearTimer)
        this.setState({ text: children, head: 0, tail: 0, old: '', key: 0, numeric: true })
      } else if (this.state.text !== children) {
        const a = this.state.text
        const b = children
        let head = 0
        while (head < a.length && head < b.length && a[head] === b[head]) head++
        let tail = 0
        while (tail < a.length - head && tail < b.length - head && a[a.length - 1 - tail] === b[b.length - 1 - tail]) tail++
        const numeric = /^[\d.,$€£%+\-−\s]*$/.test(a.slice(head, a.length - tail) + b.slice(head, b.length - tail))
        if (!numeric) {
          const space = (c: string | undefined) => c === undefined || /\s/.test(c)
          while (head > 0 && !space(b[head - 1]) && !space(b[head])) head--
          while (tail > 0 && !space(b[b.length - tail - 1]) && !space(b[b.length - tail])) tail--
        }
        const key = this.state.key + 1
        this.fromWidth = this.rootWidth()
        if (this.clearTimer) clearTimeout(this.clearTimer)
        this.setState({ text: b, head, tail, old: a.slice(head, a.length - tail), key, numeric })
        this.clearTimer = setTimeout(() => {
          this.setState((v) => (v.key === key ? { ...v, old: '' } : v))
        }, 700)
      }
    }
    if (this.state.key !== prevState.key || reduced !== prevProps.reduced || (reduced && children !== prevProps.children)) {
      this.layoutWidth()
    }
  }

  componentWillUnmount() {
    if (this.clearTimer) clearTimeout(this.clearTimer)
    if (this.widthTimer) clearTimeout(this.widthTimer)
  }

  render() {
    const { children, stagger = 45, variant = 'roll', align, className, style, reduced } = this.props
    const { text, head, tail, old, key, numeric } = reduced
      ? { text: children, head: 0, tail: 0, old: '', key: 0, numeric: true }
      : this.state
    const now = text.slice(head, text.length - tail)
    const units = numeric ? now.split('') : now.split(/(?<=\s)/)
    return (
      <span
        ref={(el) => {
          this.root = el
        }}
        className={`ss-roll${className ? ` ${className}` : ''}`}
        data-variant={variant}
        data-align={align ?? this.state.side}
        style={style}
      >
        {text.slice(0, head)}
        <span
          ref={(el) => {
            this.mid = el
          }}
          className="ss-roll__mid"
        >
          {old && (
            <span key={`o${key}`} className="ss-roll__item" data-out>
              {old}
            </span>
          )}
          <span key={`n${key}`} className="ss-roll__item" data-live>
            {key > 0 && variant === 'fade'
              ? <span className="ss-roll__char">{now}</span>
              : key > 0
              ? units.map((c, i) => (
                  <span key={i} className="ss-roll__char" style={{ animationDelay: `${i * stagger}ms` }}>
                    {c}
                  </span>
                ))
              : now}
          </span>
        </span>
        {text.slice(text.length - tail)}
      </span>
    )
  }
}
