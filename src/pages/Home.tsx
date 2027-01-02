import { Typography } from '@mui/material'
import {
    StyledProfileCard,
    StyledProfileContainer,
    StyledProfileContent,
} from '../common/styled/StyledUserProfileComponents'
import { useUserData } from '../hooks/users/useUserData'
import { UserProfile } from '../components/UserProfile'

type HomeProps = {
    idToken: string
}

export const Home = ({ idToken }: HomeProps) => {
    const { data, loading, error } = useUserData({ idToken })
    return (
        <StyledProfileContainer>
            <StyledProfileCard>
                <StyledProfileContent>
                    <Typography variant="h5" component="h1">
                        Home
                    </Typography>
                    <UserProfile data={data} loading={loading} error={error} />
                </StyledProfileContent>
            </StyledProfileCard>
        </StyledProfileContainer>
    )
}

export default Home
