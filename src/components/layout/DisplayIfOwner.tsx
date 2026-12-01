import type { FC, PropsWithChildren } from 'react'

import { useAuth } from 'providers/AuthProvider'

const DisplayIfOwner: FC<PropsWithChildren> = ({ children }) => {
  const { isOwner } = useAuth()

  if (!isOwner) return null

  return <>{children}</>
}

export default DisplayIfOwner
