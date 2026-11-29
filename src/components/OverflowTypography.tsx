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
  const [isOverflowing, setIsOverflowing] = useState(false)

  return (
    <Tooltip
      arrow
      title={isOverflowing ? (tooltipTitle ?? children) : ''}
      {...tooltipProps}
    >
      <Typography
        {...props}
        noWrap
        onMouseEnter={({ currentTarget }: MouseEvent<HTMLElement>) =>
          setIsOverflowing(
            currentTarget.scrollWidth > currentTarget.clientWidth
          )
        }
      >
        {children}
      </Typography>
    </Tooltip>
  )
}

export default OverflowTypography
