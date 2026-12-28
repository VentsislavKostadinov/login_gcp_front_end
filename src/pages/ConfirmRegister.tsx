import { Link, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import {
    StyledLoginCard,
    StyledLoginContainer,
    StyledLoginPageWrapper,
} from '../common/styled/StyledLoginComponents'
import ConfirmRegisterForm from '../components/ConfirmRegisterForm'

export const ConfirmRegister = () => {
    return (
        <StyledLoginPageWrapper>
            <StyledLoginContainer>
                <StyledLoginCard>
                    <ConfirmRegisterForm />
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

export default ConfirmRegister
