import { Component, useEffect, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import './Popover.css'

/** CSS transform-origin keywords: a side, or a vertical and horizontal pair. */
export type PopoverOrigin = 'top' | 'bottom' | 'left' | 'right' | 'center' | `${'top' | 'bottom' | 'center'} ${'left' | 'right' | 'center'}` | `${'left' | 'right'} center`

type PopoverViewProps = HTMLAttributes<HTMLDivElement> & {
  show: boolean
  released: boolean
  origin: PopoverOrigin
}

class PopoverView extends Component<PopoverViewProps> {
  private held: { style?: CSSProperties; children: ReactNode; origin: PopoverOrigin } | null = null

  componentDidMount() {
    if (this.props.show) {
      this.held = { style: this.props.style, children: this.props.children, origin: this.props.origin }
    }
  }

  componentDidUpdate() {
    if (this.props.show) {
      this.held = { style: this.props.style, children: this.props.children, origin: this.props.origin }
    }
  }

  render() {
    const { show, released, origin, className, style, children, ...rest } = this.props
    const shown = show || released || !this.held ? { style, children, origin } : this.held
    return (
      <div
        {...rest}
        className={`ss-popover${className ? ` ${className}` : ''}`}
        data-show={show || undefined}
        data-instant={(!show && released) || undefined}
        style={{ ['--ss-popover-origin' as string]: shown.origin, ...shown.style }}>
        {shown.children}
      </div>
    )
  }
}

/**
 * A floating surface anchored to something: a menu, a snooze picker, a prompt
 * bar under a selection. It fades and scales a touch from `origin`, the side
 * nearest its trigger; the box itself never resizes while it opens. Position
 * it from rect() of the trigger.
 */
export function Popover({ show, origin = 'top left', className, style, children, ...rest }: HTMLAttributes<HTMLDivElement> & { show: boolean; origin?: PopoverOrigin }) {
  // Closing, it keeps the place and contents it had open: a scene that resets
  // the anchor or the items as it closes would otherwise make the fading
  // popover jump or change under the eye. Once it has faded, it lets go and
  // takes the live contents instantly, out of sight, so a change made while
  // it was hidden (a list reset for the next loop) doesn't play when it reopens.
  const [prevShow, setPrevShow] = useState(show)
  const [released, setReleased] = useState(false)
  if (show !== prevShow) {
    setPrevShow(show)
    if (show) setReleased(false)
  }
  useEffect(() => {
    if (show) return
    const t = setTimeout(() => setReleased(true), 320)
    return () => clearTimeout(t)
  }, [show])
  return (
    <PopoverView {...rest} show={show} released={released} origin={origin} className={className} style={style}>
      {children}
    </PopoverView>
  )
}
