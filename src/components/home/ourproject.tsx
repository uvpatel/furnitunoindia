'use client'

import { useEffect, useRef, useState } from 'react'

const POSTER_URL =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/b7ebb74a-8c8a-4f7e-8f80-55e2d74ecd05.webp'
const VIDEO_URL =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/04fd3d5f-99d7-476e-98a4-46c08518ffb3.mp4'

const TILES = [
  'Sneaker',
  'Skincare splash',
  'Latte pour',
  'Headphones',
  'Plant shop',
  'Florist bouquet',
  'Pottery wheel',
  'Serum splash',
  'Latte top-down',
  'Headphones on a stand',
]

const CYCLE_PITCH = 196
const CARD_COUNT = TILES.length
const CYCLE_LENGTH = CYCLE_PITCH * CARD_COUNT
const AUTO_SCROLL_SPEED = 50
const MOMENTUM_RETENTION = 0.05
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)'

function modulo(value: number, divisor: number) {
  return ((value % divisor) + divisor) % divisor
}

function cardPath(leftTop: number, rightTop: number, leftBottom: number, rightBottom: number, width: number) {
  const radius = 15
  return `path("M ${radius} ${leftTop} Q 0 ${leftTop} 0 ${leftTop + radius} L 0 ${leftBottom - radius} Q 0 ${leftBottom} ${radius} ${leftBottom} L ${width - radius} ${rightBottom} Q ${width} ${rightBottom} ${width} ${rightBottom - radius} L ${width} ${rightTop + radius} Q ${width} ${rightTop} ${width - radius} ${rightTop} Z")`
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@700&display=swap');

  .reelmark-hero {
    --rm-paper: #f5f8ef;
    --rm-ink: #101410;
    --rm-green: #08482d;
    --rm-mint: #dae7c7;
    position: relative;
    width: min(100vw, 133.333vh, 1440px);
    aspect-ratio: 4 / 3;
    margin-inline: auto;
    overflow: hidden;
    isolation: isolate;
    background: var(--rm-paper);
    color: var(--rm-ink);
    font-family: Inter, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  .reelmark-hero *,
  .reelmark-hero *::before,
  .reelmark-hero *::after {
    box-sizing: border-box;
  }

  .reelmark-canvas {
    position: absolute;
    inset: 0 auto auto 0;
    width: 1440px;
    height: 1080px;
    transform-origin: top left;
  }

  .reelmark-nav {
    position: absolute;
    inset: 0;
  }

  .reelmark-logo {
    position: absolute;
    left: 37px;
    top: 31px;
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--rm-green);
    font-size: 23px;
    font-weight: 600;
    letter-spacing: -0.055em;
  }

  .reelmark-logo svg {
    width: 29px;
    height: 32px;
  }

  .reelmark-links {
    position: absolute;
    left: 505px;
    top: 41px;
    display: flex;
    align-items: center;
    gap: 31px;
    color: #242824;
    font-size: 16.4px;
    font-weight: 400;
    white-space: nowrap;
  }

  .reelmark-account {
    position: absolute;
    top: 29px;
    display: grid;
    place-items: center;
    height: 40px;
    border-radius: 999px;
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
  }

  .reelmark-login {
    right: 137px;
    width: 92px;
    background: #fff;
    color: #202520;
  }

  .reelmark-signup {
    right: 39px;
    width: 97px;
    background: var(--rm-green);
    color: #fff;
  }

  .reelmark-badge {
    position: absolute;
    top: 115px;
    left: 50%;
    display: grid;
    width: 292px;
    height: 37px;
    place-items: center;
    border-radius: 999px;
    background: var(--rm-mint);
    color: var(--rm-green);
    font-size: 16.6px;
    font-weight: 500;
    transform: translateX(-50%);
    white-space: nowrap;
  }

  .reelmark-headline {
    position: absolute;
    top: 173px;
    left: 0;
    width: 100%;
    margin: 0;
    color: var(--rm-ink);
    font-family: 'Inter Tight', Inter, sans-serif;
    font-size: 88px;
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 92px;
    text-align: center;
  }

  .reelmark-headline span {
    display: block;
  }

  .reelmark-headline span + span {
    letter-spacing: -0.022em;
  }

  .reelmark-subline {
    position: absolute;
    top: 394px;
    left: 50%;
    width: 710px;
    margin: 0;
    color: #5e5e61;
    font-size: 20.8px;
    font-weight: 400;
    line-height: 32px;
    text-align: center;
    transform: translateX(-50%);
  }

  .reelmark-stage {
    position: absolute;
    inset: 0;
    overflow: hidden;
    cursor: grab;
    touch-action: pan-y;
    user-select: none;
    -webkit-user-select: none;
  }

  .reelmark-stage[data-dragging='true'] {
    cursor: grabbing;
  }

  .reelmark-card {
    position: absolute;
    overflow: hidden;
    background: #b7cba4;
    clip-path: inset(0 round 15px);
    contain: layout paint;
    pointer-events: none;
  }

  .reelmark-media {
    position: absolute;
    overflow: hidden;
    background-repeat: no-repeat;
    background-size: 500% 200%;
    background-position: 0 0;
  }

  .reelmark-media video,
  .reelmark-poster {
    position: absolute;
    top: 0;
    left: 0;
    width: 500%;
    height: 200%;
    max-width: none;
    object-fit: fill;
  }

  .reelmark-poster {
    background-image: url('${POSTER_URL}');
    background-repeat: no-repeat;
    background-size: 500% 200%;
    transition: opacity 240ms ease-out;
  }

  .reelmark-media video {
    opacity: 0;
    transition: opacity 240ms ease-out;
  }

  .reelmark-card[data-video-ready='true'] video {
    opacity: 1;
  }

  .reelmark-card[data-video-ready='true'] .reelmark-poster {
    opacity: 0;
  }

  .reelmark-play {
    position: absolute;
    bottom: 13px;
    left: 13px;
    display: grid;
    width: 31px;
    height: 31px;
    place-items: center;
    border: 1px solid rgb(255 255 255 / 54%);
    border-radius: 50%;
    background: rgb(255 255 255 / 43%);
    color: #fff;
    -webkit-backdrop-filter: blur(9px);
    backdrop-filter: blur(9px);
  }

  .reelmark-play svg {
    width: 11px;
    height: 11px;
    margin-left: 2px;
  }

  .reelmark-notes {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    overflow: visible;
  }

  .reelmark-doodle {
    overflow: visible;
    fill: none;
    stroke: var(--rm-green);
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 3px;
  }

  .reelmark-note {
    position: absolute;
    color: var(--rm-green);
    font-family: Caveat, 'Comic Sans MS', cursive;
    font-size: 30px;
    font-weight: 600;
    line-height: 0.92;
    white-space: nowrap;
  }

  .reelmark-note-be {
    top: 304px;
    left: 1212px;
    transform: rotate(16deg);
  }

  .reelmark-note-zero {
    top: 929px;
    left: 510px;
    transform: rotate(-24deg);
    font-size: 34px;
  }

  .reelmark-cta-ring {
    position: absolute;
    top: 901px;
    left: 626px;
    display: grid;
    width: 190px;
    height: 74px;
    place-items: center;
    border: 1.5px dashed var(--rm-green);
    border-radius: 999px;
  }

  .reelmark-cta {
    display: grid;
    width: 172px;
    height: 58px;
    place-items: center;
    border-radius: 999px;
    background: var(--rm-green);
    color: white;
    font-size: 16px;
    font-weight: 500;
    letter-spacing: -0.01em;
  }

  .reelmark-clock {
    position: absolute;
    top: 0;
    left: 0;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
  }

  .reelmark-sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    clip-path: inset(50%);
  }

  @media (max-width: 820px) {
    .reelmark-hero {
      width: min(100vw, 640px);
      aspect-ratio: 640 / 1360;
    }

    .reelmark-canvas {
      width: 640px;
      height: 1360px;
    }

    .reelmark-logo {
      left: 30px;
      top: 25px;
      gap: 7px;
      font-size: 24px;
    }

    .reelmark-logo svg {
      width: 31px;
      height: 34px;
    }

    .reelmark-links,
    .reelmark-login {
      display: none;
    }

    .reelmark-signup {
      top: 20px;
      right: 24px;
      width: 130px;
      height: 72px;
      font-size: 22px;
    }

    .reelmark-badge {
      top: 125px;
      width: 455px;
      height: 62px;
      font-size: 24px;
    }

    .reelmark-headline {
      top: 215px;
      padding-inline: 16px;
      font-size: 72px;
      line-height: 1.02;
    }

    .reelmark-headline span + span {
      letter-spacing: -0.035em;
    }

    .reelmark-subline {
      top: 385px;
      width: 570px;
      font-size: 30px;
      line-height: 1.48;
    }

    .reelmark-stage {
      top: 620px;
      bottom: 300px;
    }

    .reelmark-play {
      bottom: 11px;
      left: 11px;
      width: 36px;
      height: 36px;
    }

    .reelmark-slashes,
    .reelmark-be-arrow,
    .reelmark-note-be {
      display: none;
    }

    .reelmark-note-zero {
      top: 1130px;
      left: 39px;
      font-size: 40px;
    }

    .reelmark-cta-ring {
      top: 1110px;
      left: 222px;
      width: 190px;
      height: 74px;
    }

    .reelmark-cta {
      font-size: 18px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .reelmark-card,
    .reelmark-poster,
    .reelmark-media video {
      transition: none;
    }
  }
`

export default function OurProject() {
  const rootRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const clockRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const cardsRef = useRef<Array<HTMLDivElement | null>>([])
  const mediaRef = useRef<Array<HTMLDivElement | null>>([])
  const videoRef = useRef<Array<HTMLVideoElement | null>>([])
  const entrancePlayedRef = useRef(false)
  const [motionAllowed, setMotionAllowed] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setMotionAllowed(!preference.matches)
    updatePreference()
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    const frame = frameRef.current
    const canvas = canvasRef.current
    const headline = headlineRef.current
    if (!frame || !canvas || !headline) return

    const mobileQuery = window.matchMedia('(max-width: 820px)')
    let frameScale = 1

    const updateCanvasScale = () => {
      const mobile = mobileQuery.matches
      const baseWidth = mobile ? 640 : 1440
      frameScale = frame.clientWidth / baseWidth
      canvas.style.transform = `scale(${frameScale})`

      if (mobile) {
        const physicalSize = Math.min(56, Math.max(38, (frame.clientWidth / 640) * 72))
        headline.style.fontSize = `${physicalSize / frameScale}px`
      } else {
        headline.style.fontSize = '88px'
      }
    }

    updateCanvasScale()
    const resizeObserver = new ResizeObserver(updateCanvasScale)
    resizeObserver.observe(frame)
    mobileQuery.addEventListener('change', updateCanvasScale)

    return () => {
      resizeObserver.disconnect()
      mobileQuery.removeEventListener('change', updateCanvasScale)
    }
  }, [])

  useEffect(() => {
    const root = rootRef.current
    const frame = frameRef.current
    const stage = stageRef.current
    const clockNode = clockRef.current
    if (!root || !frame || !stage || !clockNode) return

    let mobile = false
    let centerX = 720
    let centerY = 687
    let depth = 706
    const pitch = CYCLE_PITCH
    let frameScale = 1

    const updateLayout = () => {
      mobile = window.matchMedia('(max-width: 820px)').matches
      centerX = mobile ? 320 : 720
      centerY = mobile ? 230 : 687
      depth = mobile ? 430 : 706
      frameScale = frame.clientWidth / (mobile ? 640 : 1440)
    }

    updateLayout()

    const drawCards = (scrollOffset: number) => {
      for (let index = 0; index < CARD_COUNT; index += 1) {
        const card = cardsRef.current[index]
        const media = mediaRef.current[index]
        if (!card || !media) continue

        const rawX = modulo(index * pitch - scrollOffset + CYCLE_LENGTH / 2, CYCLE_LENGTH) - CYCLE_LENGTH / 2
        const pushedX = rawX * (1 + 0.083 * (rawX / depth) ** 2)
        const x = centerX + pushedX
        const distance = Math.abs(x - centerX) / depth
        const width = 170 + 48 * distance ** 2
        const centerYPosition = centerY - 12 * distance ** 2
        const leftEdgeX = x - width / 2
        const rightEdgeX = x + width / 2
        const leftQ = Math.abs(leftEdgeX - centerX) / depth
        const rightQ = Math.abs(rightEdgeX - centerX) / depth
        const leftHeight = 280 + 92 * leftQ ** 2.6
        const rightHeight = 280 + 92 * rightQ ** 2.6
        const leftTopY = centerYPosition - leftHeight / 2
        const rightTopY = centerYPosition - rightHeight / 2
        const leftBottomY = centerYPosition + leftHeight / 2
        const rightBottomY = centerYPosition + rightHeight / 2
        const top = Math.min(leftTopY, rightTopY)
        const bottom = Math.max(leftBottomY, rightBottomY)
        const height = bottom - top
        const localLeftTop = leftTopY - top
        const localRightTop = rightTopY - top
        const localLeftBottom = leftBottomY - top
        const localRightBottom = rightBottomY - top
        const tileHeight = Math.max(height, width / 0.7111)
        const tileWidth = tileHeight * 0.7111
        const column = index % 5
        const row = Math.floor(index / 5)

        card.style.left = `${x - width / 2}px`
        card.style.top = `${top}px`
        card.style.width = `${width}px`
        card.style.height = `${height}px`
        card.style.clipPath = cardPath(
          localLeftTop,
          localRightTop,
          localLeftBottom,
          localRightBottom,
          width,
        )
        card.style.zIndex = `${Math.round(1000 - distance * 100)}`

        media.style.left = `${(width - tileWidth) / 2}px`
        media.style.top = `${(height - tileHeight) / 2}px`
        media.style.width = `${tileWidth}px`
        media.style.height = `${tileHeight}px`
        media.style.backgroundPosition = `${column * 25}% ${row * 100}%`

        const video = videoRef.current[index]
        if (video) {
          video.style.left = `${-column * 100}%`
          video.style.top = `${-row * 100}%`
        }
      }
    }

    if (!motionAllowed) {
      drawCards(0)

      let dragging = false
      let dragStartX = 0
      let dragOffset = 0
      let keyboardOffset = 0
      const resizeObserver = new ResizeObserver(() => {
        updateLayout()
        drawCards(keyboardOffset)
      })
      resizeObserver.observe(frame)

      const onPointerDown = (event: PointerEvent) => {
        if (event.button !== 0 && event.pointerType === 'mouse') return
        dragging = true
        dragStartX = event.clientX
        dragOffset = keyboardOffset
        stage.dataset.dragging = 'true'
        stage.setPointerCapture(event.pointerId)
      }

      const onPointerMove = (event: PointerEvent) => {
        if (!dragging) return
        const offset = dragOffset - (event.clientX - dragStartX) / frameScale
        drawCards(offset)
      }

      const onPointerUp = (event: PointerEvent) => {
        if (!dragging) return
        dragging = false
        stage.dataset.dragging = 'false'
        keyboardOffset = dragOffset - (event.clientX - dragStartX) / frameScale
        if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId)
      }

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        keyboardOffset += event.key === 'ArrowRight' ? pitch : -pitch
        drawCards(keyboardOffset)
      }

      stage.addEventListener('pointerdown', onPointerDown)
      stage.addEventListener('pointermove', onPointerMove)
      stage.addEventListener('pointerup', onPointerUp)
      stage.addEventListener('pointercancel', onPointerUp)
      stage.addEventListener('keydown', onKeyDown)

      return () => {
        resizeObserver.disconnect()
        stage.removeEventListener('pointerdown', onPointerDown)
        stage.removeEventListener('pointermove', onPointerMove)
        stage.removeEventListener('pointerup', onPointerUp)
        stage.removeEventListener('pointercancel', onPointerUp)
        stage.removeEventListener('keydown', onKeyDown)
        delete stage.dataset.dragging
      }
    }

    const clock = clockNode.animate(
      [{ transform: 'translateX(0px)' }, { transform: 'translateX(100px)' }],
      { duration: 1_000_000_000, easing: 'linear', fill: 'forwards' },
    )
    let adjustment = 0
    let momentum = 0
    let dragging = false
    let dragStartX = 0
    let dragStartOffset = 0
    let lastPointerX = 0
    let lastPointerTime = 0
    let dragVelocity = 0
    let lastFrameTime = performance.now()
    let animationFrame = 0
    const resizeObserver = new ResizeObserver(() => {
      updateLayout()
      drawCards(currentOffset())
    })
    resizeObserver.observe(frame)

    const currentBaseOffset = () =>
      (((Number(clock.currentTime) / 1000) * AUTO_SCROLL_SPEED) % CYCLE_LENGTH + CYCLE_LENGTH) %
      CYCLE_LENGTH

    const currentOffset = () => currentBaseOffset() + adjustment

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return
      dragging = true
      momentum = 0
      dragStartX = event.clientX
      dragStartOffset = currentOffset()
      lastPointerX = event.clientX
      lastPointerTime = performance.now()
      dragVelocity = 0
      stage.dataset.dragging = 'true'
      stage.setPointerCapture(event.pointerId)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return
      const now = performance.now()
      const elapsed = now - lastPointerTime
      if (elapsed > 0) {
        dragVelocity = -((event.clientX - lastPointerX) / frameScale / elapsed) * 1000
      }
      lastPointerX = event.clientX
      lastPointerTime = now

      const delta = (event.clientX - dragStartX) / frameScale
      const offset = dragStartOffset - delta
      adjustment = offset - currentBaseOffset()
      drawCards(offset)
    }

    const onPointerUp = (event: PointerEvent) => {
      if (!dragging) return
      dragging = false
      stage.dataset.dragging = 'false'
      if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId)
      adjustment = currentOffset() - currentBaseOffset()
      momentum = dragVelocity
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      adjustment += event.key === 'ArrowRight' ? pitch : -pitch
    }

    stage.addEventListener('pointerdown', onPointerDown)
    stage.addEventListener('pointermove', onPointerMove)
    stage.addEventListener('pointerup', onPointerUp)
    stage.addEventListener('pointercancel', onPointerUp)
    stage.addEventListener('keydown', onKeyDown)

    const tick = (now: number) => {
      const elapsed = Math.min((now - lastFrameTime) / 1000, 0.05)
      lastFrameTime = now

      if (!dragging) {
        adjustment += momentum * elapsed
        momentum *= MOMENTUM_RETENTION ** elapsed
        if (Math.abs(momentum) < 1) momentum = 0
        drawCards(currentOffset())
      }

      animationFrame = requestAnimationFrame(tick)
    }

    drawCards(0)
    animationFrame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(animationFrame)
      resizeObserver.disconnect()
      clock.cancel()
      stage.removeEventListener('pointerdown', onPointerDown)
      stage.removeEventListener('pointermove', onPointerMove)
      stage.removeEventListener('pointerup', onPointerUp)
      stage.removeEventListener('pointercancel', onPointerUp)
      stage.removeEventListener('keydown', onKeyDown)
      delete stage.dataset.dragging
    }
  }, [motionAllowed])

  useEffect(() => {
    const root = rootRef.current
    if (!root || !motionAllowed || entrancePlayedRef.current) return
    entrancePlayedRef.current = true

    const entranceAnimations: Animation[] = []
    const play = (selector: string, keyframes: Keyframe[], options: KeyframeAnimationOptions) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((element) => {
        entranceAnimations.push(element.animate(keyframes, { fill: 'both', ...options }))
      })
    }

    play('.reelmark-nav', [{ opacity: 0, transform: 'translateY(-14px)' }, { opacity: 1, transform: 'translateY(0)' }], {
      duration: 470,
      easing: EASE_OUT,
    })
    play('.reelmark-badge', [{ opacity: 0, transform: 'translate(-50%, 8px) scale(0.96)' }, { opacity: 1, transform: 'translate(-50%, 0) scale(1)' }], {
      duration: 460,
      delay: 150,
      easing: EASE_OUT,
    })
    play('.reelmark-headline span', [{ opacity: 0, filter: 'blur(10px)', transform: 'translateY(22px)' }, { opacity: 1, filter: 'blur(0)', transform: 'translateY(0)' }], {
      duration: 620,
      delay: 280,
      easing: EASE_OUT,
    })
    play('.reelmark-subline', [{ opacity: 0, transform: 'translate(-50%, 12px)' }, { opacity: 1, transform: 'translate(-50%, 0)' }], {
      duration: 520,
      delay: 470,
      easing: EASE_OUT,
    })
    play('.reelmark-card', [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'translateY(0)' }], {
      duration: 650,
      delay: 620,
      easing: EASE_OUT,
    })
    play('.reelmark-cta-ring', [{ opacity: 0, transform: 'scale(0.95)' }, { opacity: 1, transform: 'scale(1)' }], {
      duration: 430,
      delay: 760,
      easing: EASE_OUT,
    })
    play('.reelmark-note', [{ opacity: 0 }, { opacity: 1 }], {
      duration: 360,
      delay: 1080,
      easing: 'ease-out',
    })

    root.querySelectorAll<SVGPathElement>('.reelmark-doodle path').forEach((path, index) => {
      const length = path.getTotalLength()
      path.style.strokeDasharray = `${length}`
      path.style.strokeDashoffset = `${length}`
      entranceAnimations.push(
        path.animate([{ strokeDashoffset: length }, { strokeDashoffset: 0 }], {
          duration: 850,
          delay: 820 + index * 90,
          easing: EASE_OUT,
          fill: 'both',
        }),
      )
    })

    return () => entranceAnimations.forEach((animation) => animation.cancel())
  }, [motionAllowed])

  useEffect(() => {
    if (!motionAllowed) return
    const videos = videoRef.current.filter((video): video is HTMLVideoElement => video !== null)
    if (videos.length === 0) return

    const startedAt = performance.now()
    const readyVideos = new Set<HTMLVideoElement>()
    const markReady = (video: HTMLVideoElement) => {
      readyVideos.add(video)
      const card = video.closest<HTMLElement>('.reelmark-card')
      if (card) card.dataset.videoReady = 'true'
      if (video.duration > 0) {
        video.currentTime = ((performance.now() - startedAt) / 1000) % video.duration
      }
      void video.play().catch(() => {
        if (card) card.dataset.videoState = 'unavailable'
      })
    }

    const handleReady = (event: Event) => {
      const video = event.currentTarget
      if (video instanceof HTMLVideoElement) markReady(video)
    }

    const handleError = (event: Event) => {
      const video = event.currentTarget
      if (!(video instanceof HTMLVideoElement)) return
      const card = video.closest<HTMLElement>('.reelmark-card')
      if (card) card.dataset.videoState = 'unavailable'
    }

    videos.forEach((video) => {
      video.addEventListener('loadeddata', handleReady)
      video.addEventListener('error', handleError)
      if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) markReady(video)
    })

    const syncInterval = window.setInterval(() => {
      const now = (performance.now() - startedAt) / 1000
      videos.forEach((video) => {
        if (!readyVideos.has(video) || !video.duration) return
        const expected = now % video.duration
        let drift = video.currentTime - expected
        if (drift > video.duration / 2) drift -= video.duration
        if (drift < -video.duration / 2) drift += video.duration
        if (Math.abs(drift) > 0.16) video.currentTime = expected
      })
    }, 1000)

    return () => {
      window.clearInterval(syncInterval)
      videos.forEach((video) => {
        video.pause()
        video.removeEventListener('loadeddata', handleReady)
        video.removeEventListener('error', handleError)
      })
    }
  }, [motionAllowed])

  return (
    <section ref={frameRef} className="reelmark-hero" aria-label="Reelmark creator marketplace">
      <style>{styles}</style>
      <div ref={rootRef} className="reelmark-canvas">
        <header className="reelmark-nav">
          <div className="reelmark-logo" aria-label="Reelmark">
            <svg viewBox="0 0 32 36" fill="none" aria-hidden="true">
              <path d="M5 22.5C5 12.6 12.8 5 26.4 4.5C26 18.4 18.6 27 9.5 27" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" />
              <path d="M4.6 31.5C9.4 21.9 15.4 15.2 24.7 8.6" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" />
            </svg>
            <span>Reelmark</span>
          </div>
          <nav className="reelmark-links" aria-label="Main navigation">
            <span>Brands</span>
            <span>Creators</span>
            <span>Pricing</span>
            <span>Use Cases</span>
            <span>Contact</span>
          </nav>
          <span className="reelmark-account reelmark-login">Log in</span>
          <span className="reelmark-account reelmark-signup">Sign up</span>
        </header>

        <div className="reelmark-badge">Trusted by 120,000+ indie makers</div>

        <h1 ref={headlineRef} className="reelmark-headline">
          <span>Captivate Crowds</span>
          <span>with Snackable Reels</span>
        </h1>

        <p className="reelmark-subline">
          Grow your brand with short, snappy product clips by
          <br />
          our handpicked video makers. Our crew is ready to
          <br />
          lift your next launch higher.
        </p>

        <div
          ref={stageRef}
          className="reelmark-stage"
          role="region"
          aria-label="Product clip carousel. Drag or use the left and right arrow keys."
          aria-roledescription="carousel"
          tabIndex={0}
        >
          {TILES.map((label, index) => {
            const column = index % 5
            const row = Math.floor(index / 5)
            return (
              <div
                key={label}
                ref={(element) => {
                  cardsRef.current[index] = element
                }}
                className="reelmark-card"
                aria-hidden="true"
                data-tile={label}
              >
                <div
                  ref={(element) => {
                    mediaRef.current[index] = element
                  }}
                  className="reelmark-media"
                >
                  <div
                    className="reelmark-poster"
                    style={{ backgroundPosition: `${column * 25}% ${row * 100}%` }}
                  />
                  {motionAllowed && (
                    <video
                      ref={(element) => {
                        videoRef.current[index] = element
                      }}
                      src={VIDEO_URL}
                      muted
                      playsInline
                      loop
                      preload="auto"
                      aria-hidden="true"
                      style={{
                        left: `${-column * 100}%`,
                        top: `${-row * 100}%`,
                      }}
                    />
                  )}
                </div>
                <span className="reelmark-play">
                  <svg viewBox="0 0 12 14" fill="none" aria-hidden="true">
                    <path d="M2 1.9C2 1.1 2.9.6 3.6 1.1L10.3 5.2C11 5.6 11 6.6 10.3 7L3.6 12.1C2.9 12.6 2 12.1 2 11.3V1.9Z" fill="currentColor" />
                  </svg>
                </span>
              </div>
            )
          })}
        </div>

        <svg className="reelmark-notes" viewBox="0 0 1440 1080" aria-hidden="true">
          <g className="reelmark-doodle reelmark-slashes">
            <path d="m265 365-10 30" />
            <path d="m282 367-10 31" />
          </g>
          <g className="reelmark-doodle reelmark-be-arrow">
            <path d="M1254 369c4 35 16 62 8 86-5 16-22 26-38 37" />
            <path d="m1227 488-2 14 14-1" />
          </g>
          <g className="reelmark-doodle reelmark-zero-arrow">
            <path d="M590 977c18-4 30-16 42-29" />
            <path d="m623 948 13-2-2 13" />
          </g>
        </svg>

        <div className="reelmark-note reelmark-note-be">
          Be seen
          <br />
          with clips
        </div>
        <div className="reelmark-note reelmark-note-zero">Zero cost</div>

        <div className="reelmark-cta-ring">
          <span className="reelmark-cta">Make a Reel</span>
        </div>

        <div ref={clockRef} className="reelmark-clock" aria-hidden="true" />
        <span className="reelmark-sr-only">
          Video previews show ten product clips from one synchronized video grid.
        </span>
      </div>
    </section>
  )
}
