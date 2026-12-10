import { type FC, useContext } from 'react'

import StoryContext from './StoryContext'

const StoryOutlet: FC = () => useContext(StoryContext)

export default StoryOutlet
