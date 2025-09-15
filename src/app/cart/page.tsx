"use client";

import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

import { useCart } from "../context/CartContext";
import CartSummary from "../components/CartSummary";

export default function CartPage() {
  const { cart, removeFromCart, addToCart, removeItemFromCart } = useCart();

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Your Cart
      </Typography>

      {cart.length === 0 ? (
        <Typography variant="h6" sx={{ mt: 3 }}>
          Your cart is empty.
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {cart.map((item) => (
            <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={item.image}
                  alt={item.name}
                />
                <CardContent sx={{ flex: 1 }}>
                  <Typography variant="h6">{item.name}</Typography>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {item.description}{" "}
                    {/* Getting error here in cart/page.tsx */}
                  </Typography>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Typography variant="body1">
                      Price: ${item.price.toFixed(2)}
                    </Typography>
                    <Typography variant="body2">
                      Qty: {item.quantity}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Subtotal: ${(item.price * item.quantity).toFixed(2)}
                    </Typography>
                  </Stack>
                </CardContent>

                <CardActions>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={() => addToCart(item)}
                  >
                    +
                  </Button>

                  <Button
                    size="small"
                    variant="contained"
                    onClick={() => removeItemFromCart(item)}
                  >
                    -
                  </Button>

                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Summary (Checkout + Clear Cart) */}
      <Box sx={{ mt: 4 }}>
        <CartSummary />
      </Box>
    </Box>
  );
}
