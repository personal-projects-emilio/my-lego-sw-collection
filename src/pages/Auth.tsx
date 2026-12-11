import { type FC, useState } from 'react'
import { Controller, type SubmitHandler, useForm } from 'react-hook-form'
import { MdVisibility, MdVisibilityOff } from 'react-icons/md'

import { zodResolver } from '@hookform/resolvers/zod'
import {
  Button,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from '@mui/material'
import { FirebaseError } from 'firebase/app'
import { useAuth } from 'providers/AuthProvider'
import { makeStyles } from 'tss-react/mui'
import { authValidationSchema, type LoginInputs } from 'types/auth'

const wrongCredentialCodes = [
  'auth/invalid-credential',
  'auth/user-not-found',
  'auth/wrong-password',
]

const useAuthStyles = makeStyles({ name: 'Auth' })((theme) => ({
  container: {
    padding: theme.spacing(2),
    margin: theme.spacing(2),
    boxSizing: 'border-box',
    display: 'grid',
    gap: theme.spacing(2),
  },
  button: {
    justifySelf: 'center',
  },
}))

const Auth: FC = () => {
  const { classes } = useAuthStyles()
  const [showPassword, setShowPassword] = useState(false)
  const { login, isLoading } = useAuth()
  const {
    control,
    formState: { errors },
    handleSubmit,
    setError,
  } = useForm<LoginInputs>({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(authValidationSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  })

  const onSubmit: SubmitHandler<LoginInputs> = (data) =>
    login(data, {
      onError: (error) =>
        setError('root', {
          message:
            error instanceof FirebaseError &&
            wrongCredentialCodes.includes(error.code)
              ? 'Wrong email or password'
              : 'Unable to log in, try again',
        }),
    })

  return (
    <Paper
      className={classes.container}
      component="form"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
    >
      <Controller
        name="email"
        control={control}
        render={({ field, fieldState }) => {
          return (
            <TextField
              {...field}
              autoComplete="username"
              error={fieldState.invalid}
              fullWidth
              helperText={fieldState.error?.message}
              id="email"
              label="Email"
              placeholder="Email@exemple.com"
              required
            />
          )
        }}
      />
      <Controller
        name="password"
        control={control}
        render={({ field, fieldState }) => {
          return (
            <TextField
              {...field}
              autoComplete="current-password"
              error={fieldState.invalid}
              fullWidth
              helperText={fieldState.error?.message}
              id="password"
              label="Password"
              required
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="Toggle password visibility"
                        onClick={() => setShowPassword((prev) => !prev)}
                      >
                        {showPassword ? <MdVisibility /> : <MdVisibilityOff />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              type={showPassword ? 'text' : 'password'}
            />
          )
        }}
      />
      {errors.root && (
        <Typography color="error" role="alert">
          {errors.root.message}
        </Typography>
      )}
      <Button
        className={classes.button}
        color="primary"
        disabled={isLoading}
        type="submit"
        variant="contained"
      >
        Login
      </Button>
    </Paper>
  )
}

export default Auth
