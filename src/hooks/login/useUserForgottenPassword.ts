import { useRegisterApi } from '../register/useRegisterApi'
import { ApiRoutes } from '../../utils/apiRoutes'

export const useUserForgottenPassword = () => {
    const { data, loading, error, response, send } = useRegisterApi<
        void,
        { email: string }
    >(ApiRoutes.FORGOTTEN_PASSWORD, 'Failed to request a password reset')

    const forgottenPassword = async (email: string): Promise<boolean> => {
        return (await send({ email })) !== null
    }

    return { data, loading, error, response, forgottenPassword }
}
