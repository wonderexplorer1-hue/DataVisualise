import { createTheme } from '@mui/material/styles';
import { green, lightBlue, red} from '@mui/material/colors';

export const theme = createTheme({
    palette: {
        // mode: 'dark',
        primary: {
            main: red[400],
        },
        secondary: {
            main: green[500],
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