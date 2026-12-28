import { Link, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import {
    StyledLoginCard,
    StyledLoginContainer,
    StyledLoginPageWrapper,
} from '../common/styled/StyledLoginComponents'
import RegisterForm from '../components/RegisterForm'

export const Register = () => {
    return (
        <StyledLoginPageWrapper>
            <StyledLoginContainer>
                <StyledLoginCard>
                    <RegisterForm />
                    <Typography align="center" sx={{ mt: 2 }}>
                        <Link component={RouterLink} to="/login">
                            Go back
                        </Link>
                    </Typography>
                </StyledLoginCard>
            </StyledLoginContainer>
        </StyledLoginPageWrapper>
    )
}

export default Register
