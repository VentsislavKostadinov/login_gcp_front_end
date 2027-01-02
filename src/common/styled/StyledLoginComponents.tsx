import { Container, Paper, Stack, Typography } from '@mui/material'
import type { ContainerProps, PaperProps, StackProps } from '@mui/material'
import { styled } from '@mui/material/styles'
import { colors, spacing } from '../../utils/theme'

const ElevatedPaper = (props: PaperProps) => <Paper {...props} elevation={3} />

export const StyledLoginPageWrapper = styled('div')({
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
})

export const StyledLoginContainer = (props: ContainerProps) => (
    <Container {...props} maxWidth="xs" />
)

export const StyledLoginCard = styled(ElevatedPaper)({
    padding: spacing.xl,
    borderRadius: 16,
})

export const StyledLoginFormContent = (props: StackProps) => (
    <Stack {...props} spacing={spacing.md} />
)

export const StyledFormTitle = styled(Typography)({
    fontWeight: 600,
}) as typeof Typography

export const StyledPasswordRequirement = styled(Typography)(({ theme }) => ({
    ...theme.typography.caption,
    color: theme.palette.text.secondary,
    '&::before': {
        content: '"* "',
        color: colors.danger,
    },
}))
