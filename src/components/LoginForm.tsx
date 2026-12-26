import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Alert, Box, Button, TextField } from '@mui/material'
import {
    StyledFormTitle,
    StyledLoginFormContent,
} from '../common/styled/StyledLoginComponents'
import { useUserLogin } from '../hooks/useUserLogin'
import type { LoginFormResponse } from '../model/LoginForm.types'

type LoginFormProps = {
    onLoginSuccess: (data: LoginFormResponse) => void
}

export const LoginForm = ({ onLoginSuccess }: LoginFormProps) => {
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const { loading, error, login } = useUserLogin()

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        let data: LoginFormResponse
        try {
            data = await login({ email, password })
        } catch {
            // The login hook exposes the error in the alert below.
            return
        }
        onLoginSuccess(data)
    }

    return (
        <Box component="form" onSubmit={handleSubmit} noValidate>
            <StyledLoginFormContent>
                <StyledFormTitle variant="h5" component="h1">
                    Sign in
                </StyledFormTitle>

                <TextField
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                    fullWidth
                />

                <TextField
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                    fullWidth
                />

                {error && <Alert severity="error">{error.message}</Alert>}

                <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    loading={loading}
                    disabled={loading}
                >
                    Sign in
                </Button>
            </StyledLoginFormContent>
        </Box>
    )
}

export default LoginForm
