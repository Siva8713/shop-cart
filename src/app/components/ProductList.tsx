"use client";

import Grid from "@mui/material/Grid";
import type { Product } from "../../data/products";
import ProductCard from "./ProductCard";

export default function ProductList({ products }: { products: Product[] }) {
  return (
    <Grid container spacing={3}>
      {products.map((product) => (
        // use `size` instead of xs/sm/md item props (MUI v7 Grid v2 API)
        <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <ProductCard product={product} />
        </Grid>
      ))}
    </Grid>
  );
}
