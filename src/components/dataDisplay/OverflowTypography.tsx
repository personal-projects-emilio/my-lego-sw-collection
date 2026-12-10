import {
  type FC,
  type PropsWithChildren,
  type ReactNode,
  useEffect,
  useState,
} from 'react'

import {
  Tooltip,
  type TooltipProps,
  Typography,
  type TypographyProps,
} from '@mui/material'
import { makeStyles } from 'tss-react/mui'

type OverflowTypographyProps = TypographyProps & {
  lines?: number
  tooltipProps?: Omit<TooltipProps, 'title' | 'children'>
  tooltipTitle?: ReactNode
}

const focusableSelector =
  'a[href], button, input, select, textarea, [role="gridcell"], [tabindex]:not([tabindex="-1"])'

const useOverflowTypographyStyles = makeStyles<{ lines: number }>({
  name: 'OverflowTypography',
})((_theme, { lines }) => ({
  clamped: {
    display: '-webkit-box',
    overflow: 'hidden',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: lines,
  },
}))

const isOverflowing = ({
  element,
  lines,
}: {
  element: HTMLElement
  lines: number
}) =>
  lines > 1
    ? element.scrollHeight > element.clientHeight
    : element.scrollWidth > element.clientWidth

const OverflowTypography: FC<PropsWithChildren<OverflowTypographyProps>> = ({
  children,
  className,
  lines = 1,
  tooltipProps,
  tooltipTitle,
  ...props
}) => {
  const { classes } = useOverflowTypographyStyles({ lines })
  const [element, setElement] = useState<HTMLElement | null>(null)
  const [isCut, setIsCut] = useState(false)
  const [isTooltipOpen, setIsTooltipOpen] = useState(false)
  const [isParentFocused, setIsParentFocused] = useState(false)
  const focusParent =
    element?.parentElement?.closest<HTMLElement>(focusableSelector) ?? null

  useEffect(() => {
    if (!element) return
    const updateIsCut = () => setIsCut(isOverflowing({ element, lines }))
    const observer = new ResizeObserver(updateIsCut)
    observer.observe(element)
    updateIsCut()
    return () => observer.disconnect()
  }, [children, element, lines])

  useEffect(() => {
    if (!focusParent) return
    const onFocusIn = () =>
      setIsParentFocused(focusParent.matches(':focus-visible'))
    const onFocusOut = () => setIsParentFocused(false)
    focusParent.addEventListener('focusin', onFocusIn)
    focusParent.addEventListener('focusout', onFocusOut)
    return () => {
      focusParent.removeEventListener('focusin', onFocusIn)
      focusParent.removeEventListener('focusout', onFocusOut)
    }
  }, [focusParent])

  return (
    <Tooltip
      arrow
      onClose={() => setIsTooltipOpen(false)}
      onOpen={() => setIsTooltipOpen(true)}
      open={isCut && (isTooltipOpen || isParentFocused)}
      title={tooltipTitle ?? children}
      {...tooltipProps}
    >
      <Typography
        {...props}
        ref={setElement}
        className={
          lines > 1 ? `${classes.clamped} ${className ?? ''}` : className
        }
        noWrap={lines === 1}
        tabIndex={isCut && !focusParent ? 0 : undefined}
      >
        {children}
      </Typography>
    </Tooltip>
  )
}

export default OverflowTypography
