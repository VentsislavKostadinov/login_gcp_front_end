import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Alert, Box, Link } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import {
    StyledFormTitle,
    StyledLoginFormContent,
} from '../common/styled/StyledLoginComponents'
import CommonTextField from '../common/CommonTextField'
import CommonPasswordField from '../common/CommonPasswordField'
import SendButton from './common/SendButton'
import { useUserLogin } from '../hooks/login/useUserLogin'
import type { LoginFormResponse } from '../model/LoginForm.types'
import { isValidEmail } from '../utils/validateEmail'

type LoginFormProps = {
    onLoginSuccess: (data: LoginFormResponse) => void
}

export const LoginForm = ({ onLoginSuccess }: LoginFormProps) => {
    const [email, setEmail] = useState<string>('')
    const [emailTouched, setEmailTouched] = useState<boolean>(false)
    const [password, setPassword] = useState<string>('')
    const { loading, error, login } = useUserLogin()
    const emailInvalid = !isValidEmail(email)
    const isLoginFormValid = !emailInvalid && password.length >= 6

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (!isLoginFormValid) return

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
                    onBlur={() => setEmailTouched(true)}
                    autoComplete="email"
                    error={emailTouched && emailInvalid}
                    helperText={
                        emailTouched &&
                        emailInvalid &&
                        'Enter a valid email address.'
                    }
                    required
                />

                <CommonPasswordField
                    label="Password"
                    placeholder="Please type"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    error={password.length > 0 && password.length < 6}
                    required
                />

                <Link
                    component={RouterLink}
                    to="/forgot-password"
                    sx={{ alignSelf: 'flex-end' }}
                >
                    Forgotten password
                </Link>

                {error && <Alert severity="error">{error.message}</Alert>}
                <SendButton
                    label="Sign in"
                    loading={loading}
                    disabled={!isLoginFormValid}
                />
            </StyledLoginFormContent>
        </Box>
    )
}

export default LoginForm
