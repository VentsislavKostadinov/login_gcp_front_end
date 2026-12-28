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
import { useUserRegister } from '../hooks/useUserRegister'
import type { RegisterFormValues } from '../model/RegisterForm.types'

export const RegisterForm = () => {
    const [values, setValues] = useState<RegisterFormValues>({
        email: '',
        password: '',
        repeatPassword: '',
    })
    const [passwordMismatch, setPasswordMismatch] = useState<boolean>(false)
    const [registered, setRegistered] = useState<boolean>(false)
    const { loading, error, register } = useUserRegister()

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        setPasswordMismatch(false)

        if (values.password !== values.repeatPassword) {
            setPasswordMismatch(true)
            return
        }

        const data = await register(values)
        if (data) setRegistered(true)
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
                    required
                />

                {passwordMismatch && (
                    <Alert severity="error">Passwords do not match.</Alert>
                )}
                {error && <Alert severity="error">{error.message}</Alert>}
                {registered && (
                    <Alert severity="success">
                        Your account has been created.{' '}
                        <Link component={RouterLink} to="/register/confirm">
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
