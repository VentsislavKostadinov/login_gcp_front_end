import { createTheme, ThemeProvider } from '@mui/material/styles'
import type { PropsWithChildren } from 'react'
import { StyledGlobalFonts } from '../common/styled/StyledGlobalFonts'
import { theme } from './theme'

const muiTheme = createTheme({
    typography: { fontFamily: theme.typography.fontFamily },
})

export const AppThemeProvider = ({ children }: PropsWithChildren) => (
    <ThemeProvider theme={muiTheme}>
        <StyledGlobalFonts />
        {children}
    </ThemeProvider>
)
