"use client";

import { useCart } from "../context/CartContext";
import { Box, Typography, Button, Divider } from "@mui/material";

export default function CartSummary() {
  const { cart, totalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <Box textAlign="center" mt={5}>
        <Typography variant="h6">Your cart is empty</Typography>
      </Box>
    );
  }

  return (
    <Box mt={4}>
      <Divider sx={{ mb: 2 }} />
      <Typography variant="h6">Total: ${totalPrice.toFixed(2)}</Typography>
      <Box mt={2} display="flex" gap={2}>
        <Button variant="contained" color="primary">
          Checkout
        </Button>
        <Button variant="outlined" color="secondary" onClick={clearCart}>
          Clear Cart
        </Button>
      </Box>
    </Box>
  );
}
