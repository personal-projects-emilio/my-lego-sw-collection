import { type KeyboardEvent, type PointerEvent, useState } from 'react'

const keyboardStep = 32

type DrawerWidthOptions = {
  anchor: 'left' | 'right'
  storageKey: string
  initialWidth: number
  minWidth: number
  maxWidth?: number
}

const useDrawerWidth = ({
  anchor,
  storageKey,
  initialWidth,
  minWidth,
  maxWidth = window.innerWidth,
}: DrawerWidthOptions) => {
  const clamp = (width: number) =>
    Math.round(Math.min(Math.max(width, minWidth), maxWidth))

  const [storedWidth, setStoredWidth] = useState(() => {
    try {
      return Number(localStorage.getItem(storageKey)) || initialWidth
    } catch {
      return initialWidth
    }
  })
  const width = clamp(storedWidth)

  const store = (next: number) => {
    try {
      localStorage.setItem(storageKey, String(next))
    } catch {
      return
    }
  }

  const resize = (next: number) => {
    const clamped = clamp(next)
    setStoredWidth(clamped)
    return clamped
  }

  const handleProps = {
    'aria-label': 'Resize the drawer',
    'aria-orientation': 'vertical' as const,
    'aria-valuemax': Math.round(maxWidth),
    'aria-valuemin': minWidth,
    'aria-valuenow': width,
    role: 'separator',
    tabIndex: 0,
    onDoubleClick: () => store(resize(initialWidth)),
    onKeyDown: (event: KeyboardEvent) => {
      const direction = anchor === 'right' ? 1 : -1
      const step = {
        ArrowLeft: keyboardStep * direction,
        ArrowRight: -keyboardStep * direction,
      }[event.key]
      if (!step) return
      event.preventDefault()
      store(resize(width + step))
    },
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      event.preventDefault()
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
      const bounds = event.currentTarget.parentElement?.getBoundingClientRect()
      resize(
        anchor === 'right'
          ? (bounds?.right ?? window.innerWidth) - event.clientX
          : event.clientX - (bounds?.left ?? 0)
      )
    },
    onPointerUp: () => store(width),
  }

  return { width, handleProps }
}

export default useDrawerWidth
