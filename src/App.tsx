import { Router } from './router/Router'
import { AppThemeProvider } from './utils/AppThemeProvider'

function App() {
    return (
        <AppThemeProvider>
            <Router />
        </AppThemeProvider>
    )
}

export default App
