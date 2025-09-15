"use client";

import { AppBar, Toolbar, Typography, Button, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import Link from "next/link";
import { useThemeContext } from "./ThemeContext";

export default function NavBar() {
  const { toggleTheme, mode } = useThemeContext();

  return (
    <AppBar position="static">
      <Toolbar>
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          aria-label="menu"
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Quality Shopping
        </Typography>
        <Button color="inherit" component={Link} href="/categories/men">
          Men
        </Button>
        <Button color="inherit" component={Link} href="/categories/women">
          Women
        </Button>
        <Button color="inherit" component={Link} href="/categories/kids">
          Kids
        </Button>
        <Button color="inherit" component={Link} href="/categories/accessories">
          Accessories
        </Button>
        <IconButton color="inherit" onClick={toggleTheme} sx={{ ml: 2 }}>
          {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
