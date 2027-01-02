import { useRegisterApi } from './useRegisterApi'
import { ApiRoutes } from '../../utils/apiRoutes'

export const useUserResendRegister = () => {
    const { data, loading, error, send } = useRegisterApi<
        void,
        { email: string }
    >(
        ApiRoutes.RESEND_CONFIRM_REGISTER,
        'Failed to resend registration confirmation',
    )

    const resendRegister = async (email: string): Promise<boolean> => {
        return (await send({ email })) !== null
    }

    return { data, loading, error, resendRegister }
}
