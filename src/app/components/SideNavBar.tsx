"use client";

import {
  Box,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
  Divider,
  Typography,
  IconButton,
} from "@mui/material";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import Link from "next/link";
import { useState } from "react";

const drawerWidth = 240;

const categories = {
  men: {
    "Top Wear": ["shirts", "tshirts", "hoodies"],
    "Bottom Wear": ["jeans", "trousers"],
  },
  women: {
    "Top Wear": ["shirts", "tshirts"],
    "Bottom Wear": ["jeans", "skirts"],
  },
  kids: {
    Toys: ["cars", "dolls"],
    Clothing: ["tshirts", "shorts"],
  },
  accessories: {
    Bags: ["backpacks", "handbags"],
    Watches: ["analog", "digital"],
  },
};

export default function SidebarNav({
  open,
  toggleOpen,
}: {
  open: boolean;
  toggleOpen: () => void;
}) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const handleExpand = (key: string) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      {/* Sidebar itself */}
      <Box
        sx={{
          width: open ? drawerWidth : 0,
          flexShrink: 0,
          bgcolor: "background.paper",
          borderRight: open ? "1px solid" : "none",
          borderColor: "divider",
          height: "calc(100vh - 64px)", // below AppBar
          position: "fixed",
          top: 64,
          left: 0,
          overflowY: "auto",
          transition: "width 0.3s ease",
        }}
      >
        {open && (
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                p: 1,
              }}
            >
              <Typography variant="h6">Categories</Typography>
              <IconButton onClick={toggleOpen}>
                <ChevronLeftIcon />
              </IconButton>
            </Box>
            <Divider />

            <List>
              {Object.entries(categories).map(([main, subs]) => (
                <Box key={main}>
                  <ListItemButton onClick={() => handleExpand(main)}>
                    <ListItemText
                      primary={main.charAt(0).toUpperCase() + main.slice(1)}
                    />
                    {expanded[main] ? <ExpandLess /> : <ExpandMore />}
                  </ListItemButton>

                  <Collapse in={expanded[main]} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      {Object.entries(subs).map(([sub, items]) => (
                        <Box key={sub}>
                          <ListItemButton sx={{ pl: 4 }}>
                            <ListItemText primary={sub} />
                          </ListItemButton>
                          <List component="div" disablePadding>
                            {items.map((item) => (
                              <ListItemButton
                                key={item}
                                sx={{ pl: 6 }}
                                component={Link}
                                href={`/categories/${main}/${sub
                                  .toLowerCase()
                                  .replace(/\s+/g, "-")}/${item.toLowerCase()}`}
                              >
                                <ListItemText
                                  primary={
                                    item.charAt(0).toUpperCase() + item.slice(1)
                                  }
                                />
                              </ListItemButton>
                            ))}
                          </List>
                        </Box>
                      ))}
                    </List>
                  </Collapse>
                </Box>
              ))}
            </List>
          </Box>
        )}
      </Box>

      {/* Floating reopen arrow */}
      {!open && (
        <IconButton
          onClick={toggleOpen}
          sx={{
            position: "fixed",
            top: "50%",
            left: 0,
            transform: "translateY(-50%)",
            bgcolor: "background.paper",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: "0 50% 50% 0",
            zIndex: 1300,
          }}
        >
          {/* Use right arrow here */}
          <ChevronLeftIcon
            sx={{ transform: "rotate(180deg)" }} // flip left arrow
          />
        </IconButton>
      )}
    </>
  );
}
