import { Button } from '@mui/material'
import type { ButtonProps } from '@mui/material'

type SendButtonProps = {
    label: string
    loading: NonNullable<ButtonProps['loading']>
    disabled?: ButtonProps['disabled']
}

export const SendButton = ({
    label,
    loading,
    disabled = false,
}: SendButtonProps) => (
    <Button
        type="submit"
        variant="contained"
        size="large"
        fullWidth
        loading={loading}
        disabled={loading || disabled}
    >
        {label}
    </Button>
)

export default SendButton
