import { AppBar, Container, IconButton, Toolbar, Typography } from '@mui/material'

const Navbar = () => {
    return (
        <AppBar position="static" elevation={0} style={{ height: '4em'}} >
            <Container>
            <Toolbar variant="regular">
                <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
                    {/* <MenuIcon /> */}
                    V
                </IconButton>
                <Typography variant="h6" color="inherit" component="div">
                    Photos
                </Typography>
            </Toolbar>
            </Container>
        </AppBar>
    )
}

export default Navbar