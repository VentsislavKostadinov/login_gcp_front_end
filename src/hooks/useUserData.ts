import useAxios from "axios-hooks";
import { ApiRoutes } from "../utils/apiRoutes";

type UserProfile = {
    uid: string;
    email: string;
    createdAt: string;
};

export const useUserData = ({ idToken }: { idToken: string }) => {

    const [{ data, loading, error }] = useAxios<UserProfile>(
        {
            url: ApiRoutes.ME,
            method: "GET",
            headers: { Authorization: `Bearer ${idToken}` },
        },
        { useCache: false },
    );
    return { data, loading, error };
};  