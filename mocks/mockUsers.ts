export const mockOwnerUid = 'mock-owner-uid'

export const mockOtherUserUid = 'mock-other-user-uid'

export const mockUsers = {
  owner: {
    uid: mockOwnerUid,
    email: 'mock-owner@example.test',
    password: 'mock-owner-password',
    isOwner: true,
  },
  otherUser: {
    uid: mockOtherUserUid,
    email: 'mock-other-user@example.test',
    password: 'mock-other-user-password',
    isOwner: false,
  },
} as const

export type MockUser = (typeof mockUsers)[keyof typeof mockUsers]
