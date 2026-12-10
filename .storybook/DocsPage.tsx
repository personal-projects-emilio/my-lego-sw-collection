import type { FC } from 'react'

import { Controls, Primary, Stories, Title } from '@storybook/addon-docs/blocks'

const DocsPage: FC = () => (
  <>
    <Title />
    <Primary />
    <Controls />
    <Stories includePrimary={false} />
  </>
)

export default DocsPage
