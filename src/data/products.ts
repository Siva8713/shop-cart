export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  category: string;
  subCategory: string;
  itemCategory?: string;
  description: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Men's White T-Shirt",
    image: "https://images.unsplash.com/photo-1585386959984-a41552263f60",
    price: 19.99,
    category: "men",
    subCategory: "top-wear",
    itemCategory: "tshirts",
    description: "Comfortable cotton t-shirt for men",
  },
  {
    id: "2",
    name: "Men's Blue Hoodie",
    image: "https://images.unsplash.com/photo-1602810313325-4968d209b168",
    price: 39.99,
    category: "men",
    subCategory: "top-wear",
    itemCategory: "hoodies",
    description: "Warm and stylish hoodie",
  },
  {
    id: "3",
    name: "Men's Slim Shirt",
    image: "https://images.unsplash.com/photo-1520975911846-9cf4a2e6a11d",
    price: 29.99,
    category: "men",
    subCategory: "top-wear",
    itemCategory: "shirts",
    description: "Smart casual shirt",
  },
  {
    id: "4",
    name: "Men's Chinos",
    image: "https://images.unsplash.com/photo-1514996937319-344454492b37",
    price: 34.99,
    category: "men",
    subCategory: "bottom-wear",
    itemCategory: "chinos",
    description: "Comfortable chinos",
  },

  {
    id: "10",
    name: "Women's Casual Shirt",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
    price: 29.99,
    category: "women",
    subCategory: "top-wear",
    itemCategory: "shirts",
    description: "Trendy casual shirt for women",
  },
  {
    id: "11",
    name: "Women's T-Shirt",
    image: "https://images.unsplash.com/photo-1520975911846-9cf4a2e6a11d",
    price: 21.99,
    category: "women",
    subCategory: "top-wear",
    itemCategory: "tshirts",
    description: "Soft cotton t-shirt",
  },

  {
    id: "20",
    name: "Kids Toy Car",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    price: 9.99,
    category: "kids",
    subCategory: "toys",
    itemCategory: "vehicles",
    description: "Fun toy car for kids",
  },
  {
    id: "21",
    name: "Kids T-Shirt",
    image: "https://images.unsplash.com/photo-1520975911846-9cf4a2e6a11d",
    price: 12.99,
    category: "kids",
    subCategory: "clothing",
    itemCategory: "tshirts",
    description: "Kids casual t-shirt",
  },

  {
    id: "30",
    name: "Leather Handbag",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796",
    price: 79.99,
    category: "accessories",
    subCategory: "bags",
    itemCategory: "handbags",
    description: "Elegant leather handbag",
  },
  {
    id: "31",
    name: "Classic Watch",
    image: "https://images.unsplash.com/photo-1518544881605-3a7a2a5b0b16",
    price: 129.99,
    category: "accessories",
    subCategory: "watches",
    itemCategory: "analog",
    description: "Classic analog watch",
  },
];
