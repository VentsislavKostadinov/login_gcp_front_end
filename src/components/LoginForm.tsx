import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Alert, Box } from '@mui/material'
import {
    StyledFormTitle,
    StyledLoginFormContent,
} from '../common/styled/StyledLoginComponents'
import CommonTextField from '../common/CommonTextField'
import SendButton from './common/SendButton'
import { useUserLogin } from '../hooks/login/useUserLogin'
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
        const data = await login({ email, password })
        if (data) onLoginSuccess(data)
    }

    return (
        <Box component="form" onSubmit={handleSubmit} noValidate>
            <StyledLoginFormContent>
                <StyledFormTitle variant="h5" component="h1">
                    Sign in
                </StyledFormTitle>

                <CommonTextField
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                />

                <CommonTextField
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                />

                {error && <Alert severity="error">{error.message}</Alert>}

                <SendButton label="Sign in" loading={loading} />
            </StyledLoginFormContent>
        </Box>
    )
}

export default LoginForm
