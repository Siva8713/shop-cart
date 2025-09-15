import CategoryRenderer from "@/app/components/CategoryRenderer";
import { Box, Typography, Breadcrumbs, Link as MuiLink } from "@mui/material";
import NextLink from "next/link";

interface Props {
  params: Promise<{ mainCategory: string; subCategory: string }>;
}

export default async function SubCategoryPage({ params }: Props) {
  const { mainCategory, subCategory } = await params;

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
        <MuiLink
          component={NextLink}
          href={`/categories/${mainCategory}`}
          underline="hover"
          color="inherit"
        >
          {mainCategory}
        </MuiLink>
        <Typography color="text.primary">{subCategory}</Typography>
      </Breadcrumbs>

      <Typography variant="h4" gutterBottom>
        {subCategory}
      </Typography>
      <CategoryRenderer mainCategory={mainCategory} subCategory={subCategory} />
    </Box>
  );
}
