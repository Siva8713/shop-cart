import * as React from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import MuiThemeProvider from "../app/components/MuiThemeProvider"; // Import your custom theme provider

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <MuiThemeProvider>{props.children}</MuiThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
