import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import App from "./App";
const theme = createTheme({
  palette: {
    primary:   { main: "#156598" },
    success:   { main: "#11e2e6" },
    warning:   { main: "#e65111" },
    background:{ default: "#f5f5" },
  },
  typography: { fontFamily: "'Inter', 'Roboto', sans-serif",
  },
});
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <App />
  </ThemeProvider>
);