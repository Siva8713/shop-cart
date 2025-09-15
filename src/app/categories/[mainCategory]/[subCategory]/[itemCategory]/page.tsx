import { products, Product } from "../../../../../data/products";
import ItemCategoryGrid from "./ItemCategoryGrid"; // client component

// interface Props {
//   params: Promise<{
//     mainCategory: string;
//     subCategory: string;
//     itemCategory: string;
//   }>;
// }

// export default async function ItemCategoryPage({ params }: Props) {
//   const { mainCategory, subCategory, itemCategory } = await params;

//   const filtered: Product[] = products.filter(
//     (p) =>
//       p.category === mainCategory &&
//       p.subCategory === subCategory &&
//       p.itemCategory === itemCategory
//   );

//   return (
//     <ItemCategoryGrid
//       products={filtered}
//       category={mainCategory}
//       subCategory={subCategory}
//       itemCategory={itemCategory}
//     />
//   );
// }
import CategoryRenderer from "@/app/components/CategoryRenderer";

interface Props {
  params: Promise<{
    mainCategory: string;
    subCategory: string;
    itemCategory: string;
  }>;
}

export default async function ItemCategoryPage({ params }: Props) {
  const { mainCategory, subCategory, itemCategory } = await params;
  const filtered: Product[] = products.filter(
    (p) =>
      p.category === mainCategory &&
      p.subCategory === subCategory &&
      p.itemCategory === itemCategory
  );
  return (
    <ItemCategoryGrid
      products={filtered}
      category={mainCategory}
      subCategory={subCategory}
      itemCategory={itemCategory}
    />
  );
}
