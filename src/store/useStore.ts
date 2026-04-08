import { create } from "zustand";
import { Product } from "../data/sampleData";

export interface CartItem extends Product {
  quantity: number;
}

interface UIStore {
  // Cart
  cartOpen: boolean;
  cartItems: CartItem[];
  // Auth
  authOpen: boolean;
  authMode: "login" | "register";
  isLoggedIn: boolean;
  user: { name: string; email: string } | null;
  // Page
  currentPage: "home" | "shop" | "account" | "orders" | "admin" | "admin-products" | "admin-categories" | "admin-orders" | "admin-users";

  // Cart actions
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;

  // Auth actions
  setAuthOpen: (open: boolean, mode?: "login" | "register") => void;
  login: (email: string, name: string) => void;
  logout: () => void;

  // Page navigation
  setPage: (page: UIStore["currentPage"]) => void;
}

export const useStore = create<UIStore>((set) => ({
  cartOpen: false,
  cartItems: [],
  authOpen: false,
  authMode: "login",
  isLoggedIn: false,
  user: null,
  currentPage: "home",

  setCartOpen: (open) => set({ cartOpen: open }),

  addToCart: (product) =>
    set((state) => {
      const existing = state.cartItems.find((i) => i._id === product._id);
      if (existing) {
        return {
          cartItems: state.cartItems.map((i) =>
            i._id === product._id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { cartItems: [...state.cartItems, { ...product, quantity: 1 }] };
    }),

  removeFromCart: (id) =>
    set((state) => ({ cartItems: state.cartItems.filter((i) => i._id !== id) })),

  updateQuantity: (id, qty) =>
    set((state) => ({
      cartItems:
        qty <= 0
          ? state.cartItems.filter((i) => i._id !== id)
          : state.cartItems.map((i) => (i._id === id ? { ...i, quantity: qty } : i)),
    })),

  clearCart: () => set({ cartItems: [] }),

  setAuthOpen: (open, mode = "login") =>
    set({ authOpen: open, authMode: mode }),

  login: (email, name) =>
    set({ isLoggedIn: true, user: { email, name }, authOpen: false }),

  logout: () =>
    set({ isLoggedIn: false, user: null, currentPage: "home" }),

  setPage: (page) => set({ currentPage: page }),
}));
