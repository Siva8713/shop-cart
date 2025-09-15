import CategoryRenderer from "@/app/components/CategoryRenderer";
import { Box, Typography, Breadcrumbs, Link as MuiLink } from "@mui/material";
import NextLink from "next/link";

interface Props {
  params: Promise<{ mainCategory: string }>;
}

export default async function CategoryPage({ params }: Props) {
  const { mainCategory } = await params;

  return (
    <Box p={3}>
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3 }}>
        <MuiLink
          component={NextLink}
          href="/"
          underline="hover"
          color="inherit"
        >
          Categories
        </MuiLink>
        <Typography color="text.primary">{mainCategory}</Typography>
      </Breadcrumbs>

      <Typography variant="h4" gutterBottom>
        {mainCategory}
      </Typography>
      <CategoryRenderer mainCategory={mainCategory} />
    </Box>
  );
}
