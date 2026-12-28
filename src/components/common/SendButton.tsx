import { Button } from '@mui/material'
import type { ButtonProps } from '@mui/material'

type SendButtonProps = {
    label: string
    loading: NonNullable<ButtonProps['loading']>
}

export const SendButton = ({ label, loading }: SendButtonProps) => (
    <Button
        type="submit"
        variant="contained"
        size="large"
        fullWidth
        loading={loading}
        disabled={loading}
    >
        {label}
    </Button>
)

export default SendButton
