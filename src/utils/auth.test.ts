import { FirebaseError } from 'firebase/app'
import assert from 'node:assert/strict'
import { test } from 'vitest'

import { getLoginErrorMessage } from './auth'

test.each([
  ['auth/invalid-credential', 'Wrong email or password'],
  ['auth/too-many-requests', 'Too many attempts, try again later'],
  ['auth/user-disabled', 'This account is disabled'],
  ['auth/network-request-failed', 'Unable to log in, try again'],
])('maps %s to its login message', (code, message) => {
  assert.equal(getLoginErrorMessage(new FirebaseError(code, '')), message)
})

test('gives the general login message for an error outside Firebase', () => {
  assert.equal(
    getLoginErrorMessage(new Error('offline')),
    'Unable to log in, try again'
  )
})
