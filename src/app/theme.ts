import { createTheme } from "@mui/material/styles";
import { Roboto } from "next/font/google";

export const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

// Create a base theme to get default typography properties
const baseTheme = createTheme();

// Create a theme instance.
const theme = createTheme({
  typography: {
    // Ensure all default typography properties are inherited first
    ...baseTheme.typography, // Use typography from the base theme
    fontFamily: roboto.style.fontFamily,
  },
  // You can customize your palette, components, etc. here
  // palette: {
  //   primary: {
  //     main: '#556cd6',
  //   },
  //   secondary: {
  //     main: '#19857b',
  //   },
  //   error: {
  //     main: '#red', // Example
  //   },
  // },
});

export default theme;
