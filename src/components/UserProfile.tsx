import { Alert, Typography } from '@mui/material'
import type { useUserData } from '../hooks/users/useUserData'

type UserProfileProps = ReturnType<typeof useUserData>

export const UserProfile = ({ data, loading, error }: UserProfileProps) => (
    <>
        {loading && <Typography>Loading profile...</Typography>}
        {error && (
            <Alert severity="error">
                Failed to load profile: {error.message}
            </Alert>
        )}
        {!loading && !error && data && (
            <>
                <Typography variant="body2">UID: {data.uid}</Typography>
                <Typography variant="body2">Email: {data.email}</Typography>
                <Typography variant="body2">
                    Created at: {data.createdAt}
                </Typography>
            </>
        )}
    </>
)
