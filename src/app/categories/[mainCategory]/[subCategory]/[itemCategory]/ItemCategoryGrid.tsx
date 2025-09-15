"use client";

import { Product } from "../../../../../data/products";
import { useCart } from "../../../../context/CartContext";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  CardActions,
  Box,
  Breadcrumbs,
  Link as MuiLink,
} from "@mui/material";
import NextLink from "next/link";

interface Props {
  products: Product[];
  category: string;
  subCategory: string;
  itemCategory: string;
}

export default function ItemCategoryGrid({
  products,
  category,
  subCategory,
  itemCategory,
}: Props) {
  const { addToCart } = useCart();

  if (products.length === 0) {
    return (
      <Box textAlign="center" mt={4}>
        <Typography variant="h6">No products found.</Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* ✅ Breadcrumb Navigation */}
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3 }}>
        <MuiLink
          component={NextLink}
          href={`/categories/${category}`}
          underline="hover"
          color="inherit"
        >
          {category}
        </MuiLink>
        <MuiLink
          component={NextLink}
          href={`/categories/${category}/${subCategory}`}
          underline="hover"
          color="inherit"
        >
          {subCategory}
        </MuiLink>
        <Typography color="text.primary">{itemCategory}</Typography>
      </Breadcrumbs>

      {/* ✅ Product Grid */}
      <Box
        display="grid"
        gridTemplateColumns={{
          xs: "1fr",
          sm: "1fr 1fr",
          md: "1fr 1fr 1fr",
        }}
        gap={4}
      >
        {products.map((product) => (
          <Card key={product.id}>
            <CardMedia
              component="img"
              height="200"
              image={product.image}
              alt={product.name}
            />
            <CardContent>
              <Typography variant="h6">{product.name}</Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                {product.description}
              </Typography>
              <Typography variant="body1">
                ${product.price.toFixed(2)}
              </Typography>
            </CardContent>
            <CardActions>
              <Button
                size="small"
                variant="contained"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
