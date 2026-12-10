import assert from 'node:assert/strict'
import { test, vi } from 'vitest'

import createSessionListener from './createSessionListener'

const buildUser = ({
  claims = {},
  uid,
}: {
  claims?: Record<string, unknown>
  uid: string
}) => ({
  uid,
  getIdTokenResult: () => Promise.resolve({ claims, token: `token-${uid}` }),
})

const buildSlowUser = ({ uid }: { uid: string }) => {
  let flushRead = () => {}
  const read = new Promise<{ claims: Record<string, unknown>; token: string }>(
    (resolve) => {
      flushRead = () => resolve({ claims: {}, token: `slow-token-${uid}` })
    }
  )
  return { user: { uid, getIdTokenResult: () => read }, flushRead }
}

const buildListener = () => {
  const onSession = vi.fn()
  const onUserSwitch = vi.fn()
  const listen = createSessionListener({ onSession, onUserSwitch })
  return { listen, onSession, onUserSwitch }
}

test.for([
  { name: 'the owner claim', claims: { owner: true }, isOwner: true },
  { name: 'no claim', claims: {}, isOwner: false },
  { name: 'a non-boolean claim', claims: { owner: 'true' }, isOwner: false },
])('a user with $name gets isOwner $isOwner', async ({ claims, isOwner }) => {
  const { listen, onSession } = buildListener()
  await listen(buildUser({ claims, uid: 'owner' }))
  assert.deepEqual(onSession.mock.lastCall, [
    { idToken: 'token-owner', isOwner, userId: 'owner' },
  ])
})

test('the first change never clears the cache', async () => {
  const { listen, onUserSwitch } = buildListener()
  await listen(buildUser({ uid: 'owner' }))
  assert.equal(onUserSwitch.mock.calls.length, 0)
})

test('a token refresh keeps the cache and a user switch clears it', async () => {
  const { listen, onUserSwitch } = buildListener()
  await listen(buildUser({ uid: 'owner' }))
  await listen(buildUser({ uid: 'owner' }))
  assert.equal(onUserSwitch.mock.calls.length, 0)
  await listen(null)
  assert.equal(onUserSwitch.mock.calls.length, 1)
  await listen(buildUser({ uid: 'other' }))
  assert.equal(onUserSwitch.mock.calls.length, 2)
})

test('a token read that ends after a logout is ignored', async () => {
  const { listen, onSession } = buildListener()
  const { user, flushRead } = buildSlowUser({ uid: 'owner' })
  const staleRead = listen(user)
  await listen(null)
  flushRead()
  await staleRead
  assert.deepEqual(onSession.mock.calls, [[undefined]])
})

test('an older token read of the same user is ignored', async () => {
  const { listen, onSession } = buildListener()
  const { user, flushRead } = buildSlowUser({ uid: 'owner' })
  const staleRead = listen(user)
  await listen(buildUser({ claims: { owner: true }, uid: 'owner' }))
  flushRead()
  await staleRead
  assert.deepEqual(onSession.mock.calls, [
    [{ idToken: 'token-owner', isOwner: true, userId: 'owner' }],
  ])
})

test('a token that cannot be read gives no session', async () => {
  const { listen, onSession } = buildListener()
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
  try {
    await listen({
      uid: 'owner',
      getIdTokenResult: () => Promise.reject(new Error('offline')),
    })
    assert.deepEqual(onSession.mock.calls, [[undefined]])
    assert.equal(consoleError.mock.calls.length, 1)
  } finally {
    consoleError.mockRestore()
  }
})
