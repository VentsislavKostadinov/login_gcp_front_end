import { Alert, Container, Paper, Stack, Typography } from "@mui/material";
import useAxios from "axios-hooks";
import { ApiRoutes } from "../utils/apiRoutes";

type HomeProps = {
  idToken: string;
};

type UserProfile = {
  uid: string;
  email: string;
  createdAt: string;
};

export const Home = ({ idToken }: HomeProps) => {
  const [{ data, loading, error }] = useAxios<UserProfile>(
    {
      url: ApiRoutes.ME,
      method: "GET",
      headers: { Authorization: `Bearer ${idToken}` },
    },
    { useCache: false },
  );

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4, overflowWrap: "anywhere" }}>
        <Stack spacing={1}>
          <Typography variant="h5" component="h1">Home</Typography>
          {loading && <Typography>Loading profile...</Typography>}
          {error && <Alert severity="error">Failed to load profile: {error.message}</Alert>}
          {!loading && !error && data && (
            <>
              <Typography variant="body2">UID: {data.uid}</Typography>
              <Typography variant="body2">Email: {data.email}</Typography>
              <Typography variant="body2">Created at: {data.createdAt}</Typography>
            </>
          )}
        </Stack>
      </Paper>
    </Container>
  );
};

export default Home;
