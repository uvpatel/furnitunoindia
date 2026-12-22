import { Component, type CSSProperties, type ReactNode } from 'react'
import { useReducedMotion } from '../reduced-motion'
import './Swap.css'

type SwapProps = {
  id: string | number
  children: ReactNode
  duration?: number
  className?: string
  style?: CSSProperties
} & Record<`data-${string}`, unknown>

type SwapImplProps = SwapProps & { reduced: boolean }

interface SwapImplState {
  prev: { id: string | number; node: ReactNode; w?: number } | null
  size: { w: number; h: number } | null
}

class SwapImpl extends Component<SwapImplProps, SwapImplState> {
  private box: HTMLSpanElement | null = null
  private inner: HTMLSpanElement | null = null
  private ro: ResizeObserver | null = null
  private timer: ReturnType<typeof setTimeout> | null = null

  constructor(props: SwapImplProps) {
    super(props)
    this.state = { prev: null, size: null }
  }

  private measure = (observed?: boolean) => {
    const el = this.inner
    const b = this.box
    const swapping = !this.props.reduced && this.state.prev !== null
    if (!el || !b || (observed && swapping)) return
    const { width, height, transition } = b.style
    const own = { width: el.style.width, maxWidth: el.style.maxWidth }
    b.style.transition = 'none'
    b.style.width = ''
    b.style.height = ''
    el.style.width = ''
    el.style.maxWidth = ''
    const cs = getComputedStyle(el)
    const w = parseFloat(cs.width) || 0
    const h = parseFloat(cs.height) || 0
    el.style.width = own.width
    el.style.maxWidth = own.maxWidth
    b.style.width = width
    b.style.height = height
    void b.offsetWidth
    b.style.transition = transition
    this.setState((s) => (s.size && s.size.w === w && s.size.h === h ? null : { size: { w, h } }))
  }

  private observe = () => {
    this.ro?.disconnect()
    this.ro = null
    if (!this.inner) return
    this.measure()
    this.ro = new ResizeObserver(() => this.measure(true))
    this.ro.observe(this.inner)
  }

  componentDidMount() {
    this.observe()
  }

  componentDidUpdate(prevProps: SwapImplProps, prevState: SwapImplState) {
    const { id, duration = 450, reduced } = this.props
    if (prevProps.id !== id) {
      if (this.timer) clearTimeout(this.timer)
      const nextPrev = reduced ? null : { id: prevProps.id, node: prevProps.children, w: this.state.size?.w }
      this.setState({ prev: nextPrev })
      this.observe()
      if (nextPrev) {
        this.timer = setTimeout(() => this.setState({ prev: null }), duration)
      }
    } else if (reduced && this.state.prev !== null) {
      if (this.timer) clearTimeout(this.timer)
      this.setState({ prev: null })
    } else if (prevState.prev !== this.state.prev && this.state.prev && !reduced) {
      if (this.timer) clearTimeout(this.timer)
      this.timer = setTimeout(() => this.setState({ prev: null }), duration)
    }
  }

  componentWillUnmount() {
    this.ro?.disconnect()
    if (this.timer) clearTimeout(this.timer)
  }

  render() {
    const { id, children, duration = 450, className, style, reduced, ...rest } = this.props
    const { prev, size } = this.state
    const shrink = !!(prev && size && prev.w !== undefined && size.w < prev.w)
    const resizing = !!(prev && size && prev.w !== undefined && size.w !== prev.w)
    return (
      <span
        {...rest}
        ref={(el) => {
          this.box = el
        }}
        className={`ss-swap${className ? ` ${className}` : ''}`}
        data-swapping={(!reduced && resizing) || undefined}
        style={{
          width: size?.w,
          height: size?.h,
          transition: !reduced && prev
            ? `width ${duration}ms cubic-bezier(0.25, 0.8, 0.25, 1) ${shrink ? Math.round(duration * 0.5) : 0}ms, height ${duration}ms cubic-bezier(0.25, 0.8, 0.25, 1)`
            : 'none',
          ...style,
        }}
      >
        {!reduced && prev && (
          <span key={`p${prev.id}`} className="ss-swap__out" style={{ animationDuration: `${duration * 0.5}ms`, width: prev.w, maxWidth: prev.w === undefined ? undefined : 'none' }}>
            {prev.node}
          </span>
        )}
        <span
          key={`c${id}`}
          ref={(el) => {
            this.inner = el
          }}
          className="ss-swap__in"
          style={{ animationName: reduced ? 'none' : undefined, animationDuration: `${duration}ms`, ...(!reduced && prev && size ? { width: size.w, maxWidth: 'none' } : null) }}
        >
          {children}
        </span>
      </span>
    )
  }
}

/**
 * Text (or anything) replaced in place: the old fades out, the new fades in,
 * and the box eases between their sizes so the lines around it move with it,
 * never snap. Key it on what changed: `<Swap id={step}>{text}</Swap>`.
 */
export function Swap(props: SwapProps) {
  const reduced = useReducedMotion()
  return <SwapImpl {...props} reduced={reduced} />
}
