import { useRegisterApi } from './useRegisterApi'
import { ApiRoutes } from '../../utils/apiRoutes'
import type { RegisterFormValues } from '../../model/RegisterForm.types'

export const useUserRegister = () => {
    const { data, loading, error, send } = useRegisterApi<RegisterFormValues>(
        ApiRoutes.REGISTER,
        'Failed to send registration data',
    )

    const register = async (
        values: RegisterFormValues,
    ): Promise<RegisterFormValues | null> => {
        const response = await send(values)
        return response ? response.data : null
    }

    return { data, loading, error, register }
}
