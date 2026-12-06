import { createTheme } from '@mui/material/styles'

/** Tema MUI alinhado aos tokens de src/index.css */
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#6F08EF' },
    secondary: { main: '#00e1ff' },
    background: { default: '#05030f', paper: '#0a0620' },
    text: { primary: '#f3f1ff', secondary: '#a9a3cf' },
  },
  typography: {
    fontFamily: "'Figtree Variable', 'Segoe UI', system-ui, sans-serif",
  },
  components: {
    MuiContainer: {
      defaultProps: { maxWidth: 'lg' },
    },
  },
})

export default theme
