import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Alert, Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import {
    StyledFormTitle,
    StyledLoginFormContent,
    StyledPasswordRequirement,
} from '../common/styled/StyledLoginComponents'
import CommonTextField from '../common/CommonTextField'
import CommonPasswordField from '../common/CommonPasswordField'
import SendButton from './common/SendButton'
import { useUserRegister } from '../hooks/register/useUserRegister'
import type { RegisterFormValues } from '../model/RegisterForm.types'
import { isValidEmail } from '../utils/validateEmail'

export const RegisterForm = () => {
    const navigate = useNavigate()
    const [emailTouched, setEmailTouched] = useState<boolean>(false)
    const [values, setValues] = useState<RegisterFormValues>({
        email: '',
        password: '',
        repeatPassword: '',
    })
    const { loading, error, register } = useUserRegister()
    const emailInvalid = !isValidEmail(values.email)
    const passwordMismatch =
        values.repeatPassword.length > 0 &&
        values.password !== values.repeatPassword
    const isRegisterFormValid =
        !emailInvalid &&
        values.password.length >= 6 &&
        values.password === values.repeatPassword

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (!isRegisterFormValid) return

        const data = await register(values)
        if (data) {
            navigate('/register/confirm', { state: { email: values.email } })
        }
    }

    return (
        <Box component="form" onSubmit={handleSubmit} noValidate>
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
                    onBlur={() => setEmailTouched(true)}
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
                    value={values.password}
                    onChange={(event) =>
                        setValues({ ...values, password: event.target.value })
                    }
                    autoComplete="new-password"
                    error={
                        values.password.length > 0 && values.password.length < 6
                    }
                    required
                />

                <CommonPasswordField
                    label="Repeat password"
                    placeholder="Please type"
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

                <StyledPasswordRequirement id="password-requirement">
                    Password must be at least 6 characters.
                </StyledPasswordRequirement>

                {passwordMismatch && (
                    <Alert severity="error">Passwords do not match.</Alert>
                )}
                {error && <Alert severity="error">{error.message}</Alert>}

                <SendButton
                    label="Register"
                    loading={loading}
                    disabled={!isRegisterFormValid}
                />
            </StyledLoginFormContent>
        </Box>
    )
}

export default RegisterForm
