import useAxios from 'axios-hooks'
import { ApiRoutes } from '../../utils/apiRoutes'
import type { RegisterFormValues } from '../../model/RegisterForm.types'

export const useUserRegister = () => {
    const [{ data, loading, error }, execute] = useAxios<RegisterFormValues>(
        {
            url: ApiRoutes.REGISTER,
            method: 'POST',
        },
        { manual: true },
    )

    const register = async (
        values: RegisterFormValues,
    ): Promise<RegisterFormValues | null> => {
        try {
            const response = await execute({ data: values })
            return response.data
        } catch (err) {
            console.error('Failed to send registration data', err)
            return null
        }
    }

    return { data, loading, error, register }
}
