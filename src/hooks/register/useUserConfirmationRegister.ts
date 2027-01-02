import { useRegisterApi } from './useRegisterApi'
import { ApiRoutes } from '../../utils/apiRoutes'
import type { ConfirmRegisterForm } from '../../model/ConfirmRegisterForm.types'

export const useUserConfirmationRegister = () => {
    const { data, loading, error, send } = useRegisterApi<ConfirmRegisterForm>(
        ApiRoutes.CONFIRM_REGISTER,
        'Failed to confirm registration',
    )

    const confirmRegister = async (
        values: ConfirmRegisterForm,
    ): Promise<boolean> => {
        return (await send(values)) !== null
    }

    return { data, loading, error, confirmRegister }
}
