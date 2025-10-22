import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { Toaster } from "react-hot-toast";
import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";
import { ContentProvider } from "./context/ContentContext"; // 👈 yeni ekledik

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#3b82f6", // mavi
    },
    secondary: {
      main: "#9333ea", // mor
    },
    background: {
      default: "#0f172a", // arka plan
      paper: "#1e293b", // kartlar
    },
  },
  typography: {
    fontFamily: "Inter, sans-serif",
  },
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        {/* ✅ ContentProvider'ı ThemeProvider içine alıyoruz */}
        <ContentProvider>
          <App />
          <Toaster position="top-right" />
        </ContentProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
