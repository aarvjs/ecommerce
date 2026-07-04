export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Specification {
  name: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount: number; // percentage, e.g. 10 for 10%
  rating: number;
  reviewsCount: number;
  stock: number;
  brand: string;
  category: string;
  images: string[];
  specifications: Specification[];
  reviews: Review[];
  featured?: boolean;
  trending?: boolean;
  newArrival?: boolean;
}

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered";
  date: string;
  trackingCode: string;
  shippingAddress: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  addresses: {
    id: string;
    type: "Home" | "Work";
    address: string;
    city: string;
    postalCode: string;
    country: string;
  }[];
}
