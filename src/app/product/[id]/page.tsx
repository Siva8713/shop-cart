"use client";

import { products } from "../../../data/products";
import { notFound } from "next/navigation";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";
import { useCart, CartItem } from "../../context/CartContext";

interface Props {
  params: { id: string };
}

export default function ProductDetailPage({ params }: Props) {
  const product = products.find((p) => p.id === params.id);
  const { addToCart } = useCart();

  if (!product) return notFound();

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      ...product,
      quantity: 1, // 👈 add quantity so it matches CartItem
    };
    addToCart(cartItem);
  };

  return (
    <Card sx={{ maxWidth: 800, mx: "auto" }}>
      <CardMedia
        component="img"
        height="400"
        image={product.image}
        alt={product.name}
      />
      <CardContent>
        <Typography variant="h4">{product.name}</Typography>
        <Typography variant="body1" color="text.secondary">
          {product.description}
        </Typography>
        <Typography variant="h5" sx={{ mt: 2 }}>
          ${product.price.toFixed(2)}
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Button variant="contained" color="primary" onClick={handleAddToCart}>
            Add to Cart
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
