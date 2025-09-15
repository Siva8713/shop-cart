import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/authOptions";
import { prisma } from "@/lib/prisma";

import {
  Box,
  Typography,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";

export default async function RetailerDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "RETAILER") {
    redirect("/auth/login"); // Only retailers allowed
  }

  // Fetch retailer and products
  const retailer = await prisma.retailer.findUnique({
    where: { userId: session.user.id },
    include: { products: true },
  });

  if (!retailer) {
    return (
      <Box p={3}>
        <Typography variant="h4" gutterBottom>
          Retailer Dashboard
        </Typography>
        <Typography color="error" variant="body1">
          No retailer account found.
        </Typography>
      </Box>
    );
  }

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Retailer Dashboard
      </Typography>
      <Typography variant="body1" gutterBottom>
        Welcome, {retailer.storeName}
      </Typography>

      <Box mt={4}>
        <Typography variant="h6" gutterBottom>
          Your Products
        </Typography>

        {retailer.products.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No products listed yet.
          </Typography>
        ) : (
          <Card>
            <CardContent>
              <List>
                {retailer.products && retailer.products.length > 0 ? (
                  <Card>
                    <CardContent>
                      <List>
                        {retailer.products.map(
                          (product: any, index: number) => (
                            <Box key={product.id}>
                              <ListItem>
                                <ListItemText
                                  primary={product.name}
                                  secondary={`$${product.price?.toFixed(2)}`}
                                />
                              </ListItem>
                              {index < retailer.products.length - 1 && (
                                <Divider />
                              )}
                            </Box>
                          )
                        )}
                      </List>
                    </CardContent>
                  </Card>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    No products listed yet.
                  </Typography>
                )}
              </List>
            </CardContent>
          </Card>
        )}
      </Box>
    </Box>
  );
}
