import { useState } from 'react'
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    useNavigate,
} from 'react-router-dom'
import Login from '../pages/Login'
import Register from '../pages/Register'
import ConfirmRegister from '../pages/ConfirmRegister'
import ForgottenPassword from '../pages/ForgottenPassword'
import Home from '../pages/Home'
import type { LoginFormResponse } from '../model/LoginForm.types'

const AppRoutes = () => {
    const [idToken, setIdToken] = useState<string | null>(null)
    const navigate = useNavigate()

    const handleLoginSuccess = (data: LoginFormResponse) => {
        setIdToken(data.idToken)
        navigate('/home', { replace: true })
    }

    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route
                path="/login"
                element={<Login onLoginSuccess={handleLoginSuccess} />}
            />
            <Route path="/register" element={<Register />} />
            <Route path="/register/confirm" element={<ConfirmRegister />} />
            <Route path="/forgot-password" element={<ForgottenPassword />} />
            <Route
                path="/home"
                element={
                    idToken ? (
                        <Home idToken={idToken} />
                    ) : (
                        <Navigate to="/login" replace />
                    )
                }
            />
        </Routes>
    )
}

export const Router = () => {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <AppRoutes />
        </BrowserRouter>
    )
}

export default Router
