import { Button, Stack } from "@mui/material"
import { Container } from "@mui/system"
import Navbar from "../../navbar/v1/navbar"
import styles from './landing.module.scss'

const Landing = () => {
    return (
        <>
            <Navbar />
            <Container component={'div'}>
                <h1 className={styles.h1}>Visualize</h1>
                <h1 className={styles.h1}>Data</h1>
                <h1 className={styles.h2}>With Little To No Effort</h1>
                <Stack 
                    direction={{sm: 'column', md: 'row'}} 
                    justifyContent={'center'}
                    spacing={2}
                    sx={{ mt: 16 }}
                >
                    <Button 
                        variant="contained" 
                        size="large" 
                        sx={{ px: 6, py: 2, fontSize: '1.3em' }}
                        href='/product'
                    >
                        Get Started
                    </Button>
                    {/* <Button variant="outlined" size="large" >
                        View Demo
                    </Button> */}
                </Stack>

            </Container>
        </>
        
    )
}

export default Landing