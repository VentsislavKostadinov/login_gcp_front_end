import useAxios from 'axios-hooks'
import { ApiRoutes } from '../../utils/apiRoutes'

export const useUserResendRegister = () => {
    const [{ data, loading, error }, execute] = useAxios<unknown>(
        {
            url: ApiRoutes.RESEND_CONFIRM_REGISTER,
            method: 'POST',
        },
        { manual: true },
    )

    const resendRegister = async (email: string): Promise<boolean> => {
        try {
            await execute({ data: { email } })
            return true
        } catch (err) {
            console.error('Failed to resend registration confirmation', err)
            return false
        }
    }

    return { data, loading, error, resendRegister }
}
