import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Alert, Box, Button } from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'
import type { Location } from 'react-router-dom'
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
    const navigate = useNavigate()
    const { state }: Location<{ email?: string } | null> = useLocation()
    const [values, setValues] = useState<ConfirmRegisterFormValues>({
        email: state?.email ?? '',
        code: '',
    })
    const { loading, error, confirmRegister } = useUserConfirmationRegister()
    const { loading: resending, resendRegister } = useUserResendRegister()

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        const success = await confirmRegister(values)
        if (success) navigate('/login')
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
                        setValues({ ...values, code: event.target.value })
                    }}
                    autoComplete="one-time-code"
                    slotProps={{ htmlInput: { inputMode: 'numeric' } }}
                    required
                />

                {error && <Alert severity="error">{error.message}</Alert>}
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
