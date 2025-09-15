export interface ItemCategory {
  name: string;
  slug: string;
  image: string;
  description: string;
}

export interface SubCategory {
  name: string;
  slug: string;
  image: string;
  description: string;
  itemCategories?: ItemCategory[];
}

export interface MainCategory {
  name: string;
  subCategories: SubCategory[];
}

export type CategoriesData = Record<string, MainCategory>;

export const categoriesData: CategoriesData = {
  men: {
    name: "Men",
    subCategories: [
      {
        name: "Top Wear",
        slug: "top-wear",
        image: "/images/men-topwear.jpg",
        description: "Trendy shirts, t-shirts, and hoodies for men.",
        itemCategories: [
          {
            name: "Shirts",
            slug: "shirts",
            image: "/images/men-shirts.jpg",
            description: "Casual and formal shirts for all occasions.",
          },
          {
            name: "T-Shirts",
            slug: "tshirts",
            image: "/images/men-tshirts.jpg",
            description: "Cool and comfy t-shirts for daily wear.",
          },
          {
            name: "Hoodies",
            slug: "hoodies",
            image: "/images/men-hoodies.jpg",
            description: "Warm and stylish hoodies for winter vibes.",
          },
        ],
      },
      {
        name: "Bottom Wear",
        slug: "bottom-wear",
        image: "/images/men-bottomwear.jpg",
        description: "Comfortable jeans, trousers, and more.",
        itemCategories: [
          {
            name: "Jeans",
            slug: "jeans",
            image: "/images/men-jeans.jpg",
            description: "Durable and stylish jeans in all fits.",
          },
          {
            name: "Trousers",
            slug: "trousers",
            image: "/images/men-trousers.jpg",
            description: "Formal and casual trousers for work or leisure.",
          },
        ],
      },
    ],
  },
  women: {
    name: "Women",
    subCategories: [
      {
        name: "Top Wear",
        slug: "top-wear",
        image: "/images/women-topwear.jpg",
        description: "Stylish tops, t-shirts, and shirts for women.",
        itemCategories: [
          {
            name: "Shirts",
            slug: "shirts",
            image: "/images/women-shirts.jpg",
            description: "Smart and trendy shirts.",
          },
          {
            name: "T-Shirts",
            slug: "tshirts",
            image: "/images/women-tshirts.jpg",
            description: "Casual tees for everyday style.",
          },
        ],
      },
      {
        name: "Bottom Wear",
        slug: "bottom-wear",
        image: "/images/women-bottomwear.jpg",
        description: "Jeans, skirts, and pants for every occasion.",
        itemCategories: [
          {
            name: "Jeans",
            slug: "jeans",
            image: "/images/women-jeans.jpg",
            description: "Comfortable jeans in all styles.",
          },
          {
            name: "Skirts",
            slug: "skirts",
            image: "/images/women-skirts.jpg",
            description: "Chic skirts for casual and formal wear.",
          },
        ],
      },
    ],
  },
  kids: {
    name: "Kids",
    subCategories: [
      {
        name: "Toys",
        slug: "toys",
        image: "/images/kids-toys.jpg",
        description: "Fun toys and games for kids of all ages.",
      },
      {
        name: "Clothing",
        slug: "clothing",
        image: "/images/kids-clothing.jpg",
        description: "Colorful t-shirts, shorts, and more.",
      },
    ],
  },
  accessories: {
    name: "Accessories",
    subCategories: [
      {
        name: "Bags",
        slug: "bags",
        image: "/images/accessories-bags.jpg",
        description: "Backpacks, handbags, and stylish carry options.",
      },
      {
        name: "Watches",
        slug: "watches",
        image: "/images/accessories-watches.jpg",
        description: "Analog and digital watches for all styles.",
      },
    ],
  },
};
