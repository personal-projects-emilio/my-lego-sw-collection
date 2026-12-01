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

const buildListener = () => {
  const state: { currentUserId?: string } = {}
  const onSession = vi.fn()
  const onUserSwitch = vi.fn()
  const listen = createSessionListener({
    getCurrentUserId: () => state.currentUserId,
    onSession,
    onUserSwitch,
  })
  return { listen, onSession, onUserSwitch, state }
}

test.for([
  { name: 'the owner claim', claims: { owner: true }, isOwner: true },
  { name: 'no claim', claims: {}, isOwner: false },
  { name: 'a non-boolean claim', claims: { owner: 'true' }, isOwner: false },
])('a user with $name gets isOwner $isOwner', async ({ claims, isOwner }) => {
  const { listen, onSession, state } = buildListener()
  state.currentUserId = 'owner'
  await listen(buildUser({ claims, uid: 'owner' }))
  assert.deepEqual(onSession.mock.lastCall, [
    { idToken: 'token-owner', isOwner, userId: 'owner' },
  ])
})

test('the first change never clears the cache', async () => {
  const { listen, onUserSwitch, state } = buildListener()
  state.currentUserId = 'owner'
  await listen(buildUser({ uid: 'owner' }))
  assert.equal(onUserSwitch.mock.calls.length, 0)
})

test('a token refresh keeps the cache and a user switch clears it', async () => {
  const { listen, onUserSwitch, state } = buildListener()
  state.currentUserId = 'owner'
  await listen(buildUser({ uid: 'owner' }))
  await listen(buildUser({ uid: 'owner' }))
  assert.equal(onUserSwitch.mock.calls.length, 0)
  state.currentUserId = undefined
  await listen(null)
  assert.equal(onUserSwitch.mock.calls.length, 1)
  state.currentUserId = 'other'
  await listen(buildUser({ uid: 'other' }))
  assert.equal(onUserSwitch.mock.calls.length, 2)
})

test('a token read that ends after a logout is ignored', async () => {
  const { listen, onSession, state } = buildListener()
  state.currentUserId = 'owner'
  const staleRead = listen(buildUser({ uid: 'owner' }))
  state.currentUserId = undefined
  await listen(null)
  await staleRead
  assert.deepEqual(onSession.mock.calls, [[undefined]])
})

test('a token that cannot be read gives no session', async () => {
  const { listen, onSession, state } = buildListener()
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
  state.currentUserId = 'owner'
  await listen({
    uid: 'owner',
    getIdTokenResult: () => Promise.reject(new Error('offline')),
  })
  assert.deepEqual(onSession.mock.calls, [[undefined]])
  assert.equal(consoleError.mock.calls.length, 1)
  consoleError.mockRestore()
})
