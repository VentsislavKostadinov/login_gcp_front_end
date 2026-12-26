import { Container, Paper, Stack } from '@mui/material'
import type { ContainerProps, PaperProps, StackProps } from '@mui/material'
import { styled } from '@mui/material/styles'
import { spacing } from '../../utils/theme'

const MediumContainer = (props: ContainerProps) => (
    <Container {...props} maxWidth="md" />
)
const ElevatedPaper = (props: PaperProps) => <Paper {...props} elevation={3} />

export const StyledProfileContainer = styled(MediumContainer)({
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
})

export const StyledProfileCard = styled(ElevatedPaper)({
    padding: spacing.xl,
    overflowWrap: 'anywhere',
})

export const StyledProfileContent = (props: StackProps) => (
    <Stack {...props} spacing={spacing.sm} />
)
