import type { FC } from 'react'

import { Canvas } from '@storybook/addon-docs/blocks'
import { makeStyles } from 'tss-react/mui'

const useMobileCanvasStyles = makeStyles({ name: 'MobileCanvas' })({
  frame: { maxWidth: 375 },
})

const MobileCanvas: FC<{ of: Parameters<typeof Canvas>[0]['of'] }> = ({
  of,
}) => {
  const { classes } = useMobileCanvasStyles()
  return (
    <div className={classes.frame}>
      <Canvas of={of} />
    </div>
  )
}

export default MobileCanvas
