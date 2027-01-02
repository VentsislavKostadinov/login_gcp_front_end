import useAxios from 'axios-hooks'
import { ApiRoutes } from '../../utils/apiRoutes'
import type { ConfirmRegisterForm } from '../../model/ConfirmRegisterForm.types'

export const useUserConfirmationRegister = () => {
    const [{ data, loading, error }, execute] = useAxios<ConfirmRegisterForm>(
        {
            url: ApiRoutes.CONFIRM_REGISTER,
            method: 'POST',
        },
        { manual: true },
    )

    const confirmRegister = async (
        values: ConfirmRegisterForm,
    ): Promise<boolean> => {
        try {
            await execute({ data: values })
            return true
        } catch (err) {
            console.error('Failed to confirm registration', err)
            return false
        }
    }

    return { data, loading, error, confirmRegister }
}
