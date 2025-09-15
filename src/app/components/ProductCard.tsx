"use client";

import { Card, CardContent, CardMedia, Typography } from "@mui/material";
import Link from "next/link";
import type { Product } from "../../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} style={{ textDecoration: "none" }}>
      <Card sx={{ height: "100%" }}>
        <CardMedia
          component="img"
          height="200"
          image={product.image}
          alt={product.name}
        />
        <CardContent>
          <Typography variant="h6">{product.name}</Typography>
          <Typography variant="body2" color="text.secondary">
            {product.description}
          </Typography>
          <Typography variant="subtitle1">
            ${product.price.toFixed(2)}
          </Typography>
        </CardContent>
      </Card>
    </Link>
  );
}
