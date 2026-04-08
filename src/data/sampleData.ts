export interface Product {
  _id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  description: string;
  badge?: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  icon: string;
  productCount: number;
  color: string;
}

export interface Order {
  _id: string;
  date: string;
  status: "delivered" | "shipped" | "processing" | "cancelled";
  total: number;
  items: { name: string; qty: number; price: number; image: string }[];
}

export const sampleProducts: Product[] = [
  {
    _id: "1",
    name: "Premium Wireless Headphones",
    price: 199,
    originalPrice: 299,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 2341,
    stock: 15,
    description: "Industry-leading noise cancellation with premium sound quality and 30-hour battery life.",
    badge: "Sale",
  },
  {
    _id: "2",
    name: "Minimalist Leather Watch",
    price: 349,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 876,
    stock: 8,
    description: "Swiss movement with genuine leather strap. Timeless design for the modern professional.",
    badge: "New",
  },
  {
    _id: "3",
    name: "Ultra-Slim Laptop Stand",
    price: 79,
    originalPrice: 99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
    rating: 4.6,
    reviews: 1203,
    stock: 42,
    description: "Adjustable aluminum stand for perfect ergonomic positioning of your laptop.",
  },
  {
    _id: "4",
    name: "Organic Cotton T-Shirt",
    price: 45,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    rating: 4.5,
    reviews: 3420,
    stock: 200,
    description: "100% organic cotton. Soft, breathable, and sustainably sourced.",
    badge: "Eco",
  },
  {
    _id: "5",
    name: "Ceramic Pour-Over Coffee Set",
    price: 89,
    originalPrice: 120,
    category: "Kitchen",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 654,
    stock: 30,
    description: "Handcrafted ceramic dripper with matching server. Perfect brew every time.",
    badge: "Sale",
  },
  {
    _id: "6",
    name: "Smart Fitness Tracker",
    price: 129,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop",
    rating: 4.4,
    reviews: 1876,
    stock: 55,
    description: "Track your health 24/7 with heart rate, sleep, and activity monitoring.",
    badge: "New",
  },
  {
    _id: "7",
    name: "Linen Throw Blanket",
    price: 65,
    category: "Home",
    image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=400&h=400&fit=crop",
    rating: 4.6,
    reviews: 987,
    stock: 75,
    description: "Lightweight washed linen blanket. Perfect for all seasons.",
  },
  {
    _id: "8",
    name: "Mechanical Keyboard",
    price: 189,
    originalPrice: 229,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 2109,
    stock: 22,
    description: "Tactile brown switches with RGB backlight and aluminum body.",
    badge: "Sale",
  },
];

export const sampleCategories: Category[] = [
  { _id: "1", name: "Electronics", slug: "electronics", icon: "💻", productCount: 48, color: "from-blue-500 to-indigo-600" },
  { _id: "2", name: "Clothing", slug: "clothing", icon: "👕", productCount: 124, color: "from-pink-500 to-rose-600" },
  { _id: "3", name: "Accessories", slug: "accessories", icon: "⌚", productCount: 67, color: "from-amber-500 to-orange-600" },
  { _id: "4", name: "Kitchen", slug: "kitchen", icon: "☕", productCount: 39, color: "from-green-500 to-emerald-600" },
  { _id: "5", name: "Home", slug: "home", icon: "🏠", productCount: 82, color: "from-purple-500 to-violet-600" },
  { _id: "6", name: "Sports", slug: "sports", icon: "🏃", productCount: 56, color: "from-teal-500 to-cyan-600" },
];

export const sampleOrders: Order[] = [
  {
    _id: "ORD-001",
    date: "2025-06-10",
    status: "delivered",
    total: 348,
    items: [
      { name: "Premium Wireless Headphones", qty: 1, price: 199, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop" },
      { name: "Organic Cotton T-Shirt", qty: 1, price: 45, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=80&h=80&fit=crop" },
      { name: "Linen Throw Blanket", qty: 1, price: 65, image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=80&h=80&fit=crop" },
    ],
  },
  {
    _id: "ORD-002",
    date: "2025-07-01",
    status: "shipped",
    total: 279,
    items: [
      { name: "Minimalist Leather Watch", qty: 1, price: 349, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&h=80&fit=crop" },
    ],
  },
  {
    _id: "ORD-003",
    date: "2025-07-18",
    status: "processing",
    total: 189,
    items: [
      { name: "Mechanical Keyboard", qty: 1, price: 189, image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=80&h=80&fit=crop" },
    ],
  },
];

export const salesData = [
  { month: "Jan", sales: 12000, orders: 45 },
  { month: "Feb", sales: 19000, orders: 72 },
  { month: "Mar", sales: 15000, orders: 58 },
  { month: "Apr", sales: 22000, orders: 89 },
  { month: "May", sales: 28000, orders: 112 },
  { month: "Jun", sales: 24000, orders: 95 },
  { month: "Jul", sales: 31000, orders: 134 },
  { month: "Aug", sales: 29000, orders: 118 },
  { month: "Sep", sales: 35000, orders: 147 },
  { month: "Oct", sales: 38000, orders: 162 },
  { month: "Nov", sales: 45000, orders: 189 },
  { month: "Dec", sales: 52000, orders: 218 },
];
