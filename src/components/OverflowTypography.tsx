import {
  type FC,
  type MouseEvent,
  type PropsWithChildren,
  type ReactNode,
  useState,
} from 'react'

import {
  Tooltip,
  type TooltipProps,
  Typography,
  type TypographyProps,
} from '@mui/material'

type OverflowTypographyProps = TypographyProps & {
  tooltipProps?: Omit<TooltipProps, 'title' | 'children'>
  tooltipTitle?: ReactNode
}

const OverflowTypography: FC<PropsWithChildren<OverflowTypographyProps>> = ({
  children,
  tooltipProps,
  tooltipTitle,
  ...props
}) => {
  const [isTooltipOpen, setIsTooltipOpen] = useState(false)

  const typography = (
    <Typography
      {...props}
      noWrap
      onMouseEnter={({ currentTarget }: MouseEvent<HTMLElement>) =>
        setIsTooltipOpen(currentTarget.scrollWidth > currentTarget.clientWidth)
      }
      onMouseLeave={() => setIsTooltipOpen(false)}
    >
      {children}
    </Typography>
  )

  if (!isTooltipOpen) return typography

  return (
    <Tooltip arrow open title={tooltipTitle ?? children} {...tooltipProps}>
      {typography}
    </Tooltip>
  )
}

export default OverflowTypography
