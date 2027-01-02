import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Alert, Box, Link } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import {
    StyledFormTitle,
    StyledLoginFormContent,
} from '../common/styled/StyledLoginComponents'
import CommonTextField from '../common/CommonTextField'
import SendButton from './common/SendButton'
import { useUserRegister } from '../hooks/register/useUserRegister'
import type { RegisterFormValues } from '../model/RegisterForm.types'

export const RegisterForm = () => {
    const [values, setValues] = useState<RegisterFormValues>({
        email: '',
        password: '',
        repeatPassword: '',
    })
    const [registeredEmail, setRegisteredEmail] = useState<string | null>(null)
    const { loading, error, register } = useUserRegister()
    const passwordMismatch =
        values.repeatPassword.length > 0 &&
        values.password !== values.repeatPassword

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (values.password.length < 6) return
        if (values.password !== values.repeatPassword) return

        const data = await register(values)
        if (data) setRegisteredEmail(values.email)
    }

    return (
        <Box component="form" onSubmit={handleSubmit}>
            <StyledLoginFormContent>
                <StyledFormTitle variant="h5" component="h1">
                    Create account
                </StyledFormTitle>

                <CommonTextField
                    label="Email"
                    type="email"
                    value={values.email}
                    onChange={(event) =>
                        setValues({ ...values, email: event.target.value })
                    }
                    autoComplete="email"
                    required
                />

                <CommonTextField
                    label="Password"
                    type="password"
                    value={values.password}
                    onChange={(event) =>
                        setValues({ ...values, password: event.target.value })
                    }
                    autoComplete="new-password"
                    helperText="Password must be at least 6 characters."
                    error={
                        values.password.length > 0 && values.password.length < 6
                    }
                    slotProps={{ htmlInput: { minLength: 6 } }}
                    required
                />

                <CommonTextField
                    label="Repeat password"
                    type="password"
                    value={values.repeatPassword}
                    onChange={(event) =>
                        setValues({
                            ...values,
                            repeatPassword: event.target.value,
                        })
                    }
                    autoComplete="new-password"
                    error={passwordMismatch}
                    required
                />

                {passwordMismatch && (
                    <Alert severity="error">Passwords do not match.</Alert>
                )}
                {error && <Alert severity="error">{error.message}</Alert>}
                {registeredEmail && (
                    <Alert severity="success">
                        Your account has been created.{' '}
                        <Link
                            component={RouterLink}
                            to="/register/confirm"
                            state={{ email: registeredEmail }}
                        >
                            Confirm your registration
                        </Link>
                    </Alert>
                )}

                <SendButton label="Register" loading={loading} />
            </StyledLoginFormContent>
        </Box>
    )
}

export default RegisterForm
