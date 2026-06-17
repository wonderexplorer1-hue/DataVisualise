import { createTheme } from '@mui/material/styles';
import { red, grey } from '@mui/material/colors';

export const theme = createTheme({
    palette: {
        // mode: 'dark',
        primary: {
            main: red[400],
        },
        secondary: {
            main: grey[500],
        },
        // info: {
        
        // },
        // text: {

        // }
    },
    typography: {
        fontFamily: [
            '-apple-system',
            'BlinkMacSystemFont',
            '"Segoe UI"',
            'Roboto',
            '"Helvetica Neue"',
            'Arial',
            'sans-serif',
            '"Apple Color Emoji"',
            '"Segoe UI Emoji"',
            '"Segoe UI Symbol"',
        ].join(','),
    },
});