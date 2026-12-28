import { Link, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import {
    StyledLoginCard,
    StyledLoginContainer,
    StyledLoginPageWrapper,
} from '../common/styled/StyledLoginComponents'
import LoginForm from '../components/LoginForm'
import type { LoginFormResponse } from '../model/LoginForm.types'

type LoginProps = {
    onLoginSuccess: (data: LoginFormResponse) => void
}

export const Login = ({ onLoginSuccess }: LoginProps) => {
    return (
        <StyledLoginPageWrapper>
            <StyledLoginContainer>
                <StyledLoginCard>
                    <LoginForm onLoginSuccess={onLoginSuccess} />
                    <Typography align="center" sx={{ mt: 2 }}>
                        Don&apos;t have an account?{' '}
                        <Link component={RouterLink} to="/register">
                            Sign up
                        </Link>
                    </Typography>
                </StyledLoginCard>
            </StyledLoginContainer>
        </StyledLoginPageWrapper>
    )
}

export default Login
