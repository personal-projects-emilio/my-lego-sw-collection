import type { IdTokenResult, User } from 'firebase/auth'

export type Session = { idToken: string; isOwner: boolean; userId: string }

type SessionUser = Pick<User, 'uid'> & {
  getIdTokenResult: () => Promise<Pick<IdTokenResult, 'claims' | 'token'>>
}

const createSessionListener = ({
  onSession,
  onUserSwitch,
}: {
  onSession: (session?: Session) => void
  onUserSwitch: () => void
}) => {
  let isFirstChange = true
  let latestChange = 0
  let previousUserId: string | undefined

  return async (user: SessionUser | null) => {
    const change = ++latestChange
    const token = await user?.getIdTokenResult().catch((error: unknown) => {
      console.error('Unable to read the ID token', error)
    })
    if (change !== latestChange) return
    if (!isFirstChange && user?.uid !== previousUserId) onUserSwitch()
    isFirstChange = false
    previousUserId = user?.uid
    onSession(
      user && token
        ? {
            idToken: token.token,
            isOwner: token.claims.owner === true,
            userId: user.uid,
          }
        : undefined
    )
  }
}

export default createSessionListener
