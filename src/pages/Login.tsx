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
                </StyledLoginCard>
            </StyledLoginContainer>
        </StyledLoginPageWrapper>
    )
}

export default Login
