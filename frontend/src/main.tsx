import React from "react";
import ReactDOM from "react-dom/client";
import { MantineProvider, createTheme } from "@mantine/core";
import "@mantine/core/styles.css";
import App from "./App";
import "./styles.css";

const theme = createTheme({
  colors: {
    ink: [
      "#f2f5f8",
      "#e4eaf0",
      "#cfd9e3",
      "#b5c2d0",
      "#92a3b6",
      "#73859a",
      "#5b6d82",
      "#44566c",
      "#2a394e",
      "#101a27",
    ],
    sprout: [
      "#f5faeb",
      "#e8f2d3",
      "#d6e7ae",
      "#c1db85",
      "#aed163",
      "#9dc84b",
      "#95bf47",
      "#789e32",
      "#5c7b23",
      "#415818",
    ],
  },
  primaryColor: "sprout",
  primaryShade: 6,
  defaultRadius: "xl",
  fontFamily: "Avenir Next, SF Pro Display, Segoe UI, sans-serif",
  headings: {
    fontFamily: "Avenir Next, SF Pro Display, Segoe UI, sans-serif",
    fontWeight: "700",
  },
});

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <MantineProvider theme={theme}>
      <App />
    </MantineProvider>
  </React.StrictMode>,
);
