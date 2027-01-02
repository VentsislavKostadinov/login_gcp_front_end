import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Alert, Box, Button } from '@mui/material'
import { useLocation } from 'react-router-dom'
import {
    StyledFormTitle,
    StyledLoginFormContent,
} from '../common/styled/StyledLoginComponents'
import CommonTextField from '../common/CommonTextField'
import SendButton from './common/SendButton'
import { useUserConfirmationRegister } from '../hooks/register/useUserConfirmationRegister'
import { useUserResendRegister } from '../hooks/register/useUserResendRegister'
import type { ConfirmRegisterForm as ConfirmRegisterFormValues } from '../model/ConfirmRegisterForm.types'

export const ConfirmRegisterForm = () => {
    const locationState: unknown = useLocation().state
    const registeredEmail =
        typeof locationState === 'object' &&
        locationState !== null &&
        'email' in locationState &&
        typeof locationState.email === 'string'
            ? locationState.email
            : ''
    const [values, setValues] = useState<ConfirmRegisterFormValues>({
        email: registeredEmail,
        code: '',
    })
    const [confirmed, setConfirmed] = useState(false)
    const { loading, error, confirmRegister } = useUserConfirmationRegister()
    const { loading: resending, resendRegister } = useUserResendRegister()

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        setConfirmed(false)
        const success = await confirmRegister(values)
        if (success) setConfirmed(true)
    }

    return (
        <Box component="form" onSubmit={handleSubmit}>
            <StyledLoginFormContent>
                <StyledFormTitle variant="h5" component="h1">
                    Confirm registration
                </StyledFormTitle>

                <CommonTextField
                    label="Email"
                    type="email"
                    value={values.email}
                    onChange={(event) => {
                        setConfirmed(false)
                        setValues({ ...values, email: event.target.value })
                    }}
                    autoComplete="email"
                    required
                />

                <CommonTextField
                    label="Confirmation code"
                    type="text"
                    value={values.code}
                    onChange={(event) => {
                        setConfirmed(false)
                        setValues({ ...values, code: event.target.value })
                    }}
                    autoComplete="one-time-code"
                    slotProps={{ htmlInput: { inputMode: 'numeric' } }}
                    required
                />

                {error && <Alert severity="error">{error.message}</Alert>}
                {confirmed && (
                    <Alert severity="success">
                        Your account has been confirmed. You can now sign in.
                    </Alert>
                )}
                <SendButton label="Confirm registration" loading={loading} />
                <Button
                    type="button"
                    onClick={() => resendRegister(values.email)}
                    loading={resending}
                    disabled={loading || resending || !values.email.trim()}
                >
                    Resend confirmation code
                </Button>
            </StyledLoginFormContent>
        </Box>
    )
}

export default ConfirmRegisterForm
