import { FirebaseError } from 'firebase/app'

export const getLoginErrorMessage = (error: unknown) => {
  switch (error instanceof FirebaseError && error.code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Wrong email or password'
    case 'auth/too-many-requests':
      return 'Too many attempts, try again later'
    case 'auth/user-disabled':
      return 'This account is disabled'
    default:
      return 'Unable to log in, try again'
  }
}
