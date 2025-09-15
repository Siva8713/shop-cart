"use client";

import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Typography,
  Box,
} from "@mui/material";
import NextLink from "next/link";
import { categoriesData } from "@/data/categoriesData";

interface Props {
  mainCategory: string;
  subCategory?: string;
  itemCategory?: string;
}

export default function CategoryRenderer({ mainCategory, subCategory }: Props) {
  const category = categoriesData[mainCategory as keyof typeof categoriesData];
  if (!category) {
    return <Typography color="error">Category not found</Typography>;
  }

  let items;
  let basePath = `/categories/${mainCategory}`;

  if (subCategory) {
    const subCat = category.subCategories.find((s) => s.slug === subCategory);
    if (!subCat)
      return <Typography color="error">Subcategory not found</Typography>;
    items = subCat.itemCategories;
    basePath += `/${subCategory}`;
  } else {
    items = category.subCategories;
  }

  return (
    <Box
      display="grid"
      gridTemplateColumns={{ xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" }}
      gap={3}
    >
      {items?.map((item) => (
        <Card key={item.slug}>
          <CardActionArea
            component={NextLink}
            href={`${basePath}/${item.slug}`}
          >
            <CardMedia
              component="img"
              height="180"
              image={item.image}
              alt={item.name}
            />
            <CardContent>
              <Typography variant="h6">{item.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {item.description}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      ))}
    </Box>
  );
}
