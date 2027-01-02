import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Alert, Box, Link, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import {
    StyledFormTitle,
    StyledLoginCard,
    StyledLoginContainer,
    StyledLoginFormContent,
    StyledLoginPageWrapper,
} from '../common/styled/StyledLoginComponents'
import CommonTextField from '../common/CommonTextField'
import SendButton from '../components/common/SendButton'
import { useUserForgottenPassword } from '../hooks/login/useUserForgottenPassword'
import { isValidEmail } from '../utils/validateEmail'

export const ForgottenPassword = () => {
    const [email, setEmail] = useState<string>('')
    const [emailTouched, setEmailTouched] = useState<boolean>(false)
    const { loading, error, response, forgottenPassword } =
        useUserForgottenPassword()
    const emailInvalid = !isValidEmail(email)

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        setEmailTouched(true)
        if (emailInvalid) return

        await forgottenPassword(email)
    }

    return (
        <StyledLoginPageWrapper>
            <StyledLoginContainer>
                <StyledLoginCard>
                    <Box component="form" onSubmit={handleSubmit} noValidate>
                        <StyledLoginFormContent>
                            <StyledFormTitle variant="h5" component="h1">
                                Forgotten password
                            </StyledFormTitle>

                            <CommonTextField
                                label="Email"
                                type="email"
                                value={email}
                                onChange={(event) =>
                                    setEmail(event.target.value)
                                }
                                onBlur={() => setEmailTouched(true)}
                                autoComplete="email"
                                disabled={loading}
                                error={emailTouched && emailInvalid}
                                helperText={
                                    emailTouched &&
                                    emailInvalid &&
                                    'Enter a valid email address.'
                                }
                                required
                            />

                            {error && (
                                <Alert severity="error">{error.message}</Alert>
                            )}
                            {!loading && !error && response && (
                                <Alert severity="success">
                                    If an account exists for the submitted
                                    email, password reset instructions will be
                                    sent.
                                </Alert>
                            )}

                            <SendButton
                                label="Send reset instructions"
                                loading={loading}
                                disabled={emailInvalid}
                            />
                        </StyledLoginFormContent>
                    </Box>
                    <Typography align="center" sx={{ mt: 2 }}>
                        <Link component={RouterLink} to="/login">
                            Go back to sign in
                        </Link>
                    </Typography>
                </StyledLoginCard>
            </StyledLoginContainer>
        </StyledLoginPageWrapper>
    )
}

export default ForgottenPassword
