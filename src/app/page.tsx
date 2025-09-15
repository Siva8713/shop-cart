"use client";

import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActionArea,
  CardMedia,
} from "@mui/material";
import Link from "next/link";

const categories = [
  {
    name: "Men",
    path: "/categories/men",
    description: "Explore stylish shirts, t-shirts, jeans, and more for men.",
    image:
      "https://images.unsplash.com/photo-1496345875659-11f7dd282d1d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Women",
    path: "/categories/women",
    description: "Trendy tops, skirts, and dresses for every occasion.",
    image:
      "https://plus.unsplash.com/premium_photo-1681486904214-1eefdaaf1753?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Kids",
    path: "/categories/kids",
    description: "Fun and comfy clothing and toys for kids.",
    image:
      "https://images.unsplash.com/photo-1607453998774-d533f65dac99?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8S2lkc3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    name: "Accessories",
    path: "/categories/accessories",
    description: "Bags, watches, and accessories to complete your look.",
    image:
      "https://images.unsplash.com/3/www.madebyvadim.com.jpg?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YWNjZXNzb3JpZXN8ZW58MHx8MHx8fDA%3D",
  },
];

export default function HomePage() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        Welcome to E-Shop
      </Typography>
      <Typography variant="subtitle1" align="center" gutterBottom>
        Choose a category to explore products
      </Typography>

      {/* CSS Grid Layout with Box */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr", // mobile
            sm: "1fr 1fr", // tablets
            md: "1fr 1fr 1fr 1fr", // desktop
          },
          gap: 3,
          mt: 3,
        }}
      >
        {categories.map((cat) => (
          <Card key={cat.name} sx={{ height: "100%" }}>
            <CardActionArea component={Link} href={cat.path}>
              <CardMedia
                component="img"
                height="160"
                image={cat.image}
                alt={cat.name}
              />
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {cat.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {cat.description}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
