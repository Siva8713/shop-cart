"use client";

import { useState } from "react";
import { CartProvider } from "./context/CartContext";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import Link from "next/link";
import SidebarNav from "./components/SideNavBar";
import ClientOnly from "./components/ClientOnly";
import CartBadge from "./components/CartBadge";
import ThemeContextProvider from "./components/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";

const drawerWidth = 240;

export default function RootClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <ClientOnly>
      <ThemeContextProvider>
        <CartProvider>
          <AppBar position="fixed">
            <Toolbar>
              <Typography
                variant="h6"
                component={Link}
                href="/"
                style={{
                  flexGrow: 1,
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                E-Shop
              </Typography>

              <Box>
                <ThemeToggle />
                <CartBadge />
              </Box>
            </Toolbar>
          </AppBar>

          <SidebarNav
            open={sidebarOpen}
            toggleOpen={() => setSidebarOpen((prev) => !prev)}
          />

          <Box
            component="main"
            sx={{
              flexGrow: 1,
              ml: sidebarOpen ? `${drawerWidth}px` : 0,
              p: 3,
              mt: "64px", // push below AppBar
              transition: "margin 0.3s ease",
            }}
          >
            {children}
          </Box>
        </CartProvider>
      </ThemeContextProvider>
    </ClientOnly>
  );
}
