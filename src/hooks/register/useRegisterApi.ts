import useAxios from 'axios-hooks'
import type { AxiosResponse } from 'axios'
import { ApiRoutes } from '../../utils/apiRoutes'

export const useRegisterApi = <TResponse, TBody = TResponse>(
    url: ApiRoutes,
    errorMessage: string,
) => {
    const [{ data, loading, error, response }, execute] = useAxios<
        TResponse,
        TBody,
        unknown
    >({ url, method: 'POST' }, { manual: true })

    const send = async (
        values: TBody,
    ): Promise<AxiosResponse<TResponse> | null> => {
        try {
            return await execute({ data: values })
        } catch (err) {
            console.error(errorMessage, err)
            return null
        }
    }

    return { data, loading, error, response, send }
}
