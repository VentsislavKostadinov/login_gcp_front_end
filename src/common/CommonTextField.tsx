import { TextField } from '@mui/material'
import type { TextFieldProps } from '@mui/material'

export const CommonTextField = (props: TextFieldProps) => (
    <TextField fullWidth {...props} />
)

export default CommonTextField
