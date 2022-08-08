import { Box, Button, Stack } from "@mui/material"
import { Container } from "@mui/system"
import { TextInput } from "../../../shared"
import styles from './landing.module.scss'

const Uploading = () => {
    return (
        <Box width={'50%'} alignItems={'center'}>
            <Stack 
                direction={{sm: 'column'}} 
                justifyContent={'center'}
                alignItems={'left'}
                spacing={2}
                sx={{ mt: 0 }}
            >
                <h1>Upload a CSV File</h1>
                <TextInput
                    type={'file'}
                />
                <Button 
                    variant="outlined"
                    fullWidth={false}
                    sx={{ px: 4, py: 1, fontSize: '1.3em' }}
                >
                    Submit
                </Button>
            </Stack>
        </Box>
    )
}

export default Uploading