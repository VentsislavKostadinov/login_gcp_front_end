import { useState } from 'react'
import { IconButton, InputAdornment } from '@mui/material'
import type { TextFieldProps } from '@mui/material'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import CommonTextField from './CommonTextField'

export const CommonPasswordField = (
    props: Omit<TextFieldProps, 'type' | 'slotProps'>,
) => {
    const [showPassword, setShowPassword] = useState(false)

    return (
        <CommonTextField
            {...props}
            type={showPassword ? 'text' : 'password'}
            slotProps={{
                input: {
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                type="button"
                                aria-label={
                                    showPassword
                                        ? 'Hide password'
                                        : 'Show password'
                                }
                                aria-pressed={showPassword}
                                onClick={() =>
                                    setShowPassword((visible) => !visible)
                                }
                                onMouseDown={(event) => event.preventDefault()}
                                edge="end"
                            >
                                {showPassword ? (
                                    <VisibilityOff />
                                ) : (
                                    <Visibility />
                                )}
                            </IconButton>
                        </InputAdornment>
                    ),
                },
            }}
        />
    )
}

export default CommonPasswordField
