import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import CartDrawer from "./components/cart/CartDrawer";
import AuthModal from "./components/ui/AuthModal";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import AccountPage from "./pages/AccountPage";
import OrdersPage from "./pages/OrdersPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminUsers from "./pages/admin/AdminUsers";
import { useStore } from "./store/useStore";

// Admin Sidebar wrapper
function AdminLayout({ children }: { children: React.ReactNode }) {
  const { setPage, currentPage } = useStore();

  const adminLinks = [
    { label: "Dashboard", page: "admin" as const },
    { label: "Products", page: "admin-products" as const },
    { label: "Categories", page: "admin-categories" as const },
    { label: "Orders", page: "admin-orders" as const },
    { label: "Users", page: "admin-users" as const },
  ];

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <aside className="w-56 bg-gray-900 flex-shrink-0 hidden lg:block">
        <div className="p-4">
          <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3 px-2">Admin Panel</p>
          <nav className="space-y-1">
            {adminLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => setPage(link.page)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === link.page
                    ? "bg-violet-600 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}

export default function App() {
  const { currentPage } = useStore();

  const isAdminPage = currentPage.startsWith("admin");

  const renderPage = () => {
    switch (currentPage) {
      case "home": return <HomePage />;
      case "shop": return <ShopPage />;
      case "account": return <AccountPage />;
      case "orders": return <OrdersPage />;
      case "admin": return <AdminDashboard />;
      case "admin-products": return <AdminProducts />;
      case "admin-categories": return <AdminCategories />;
      case "admin-orders": return <AdminOrders />;
      case "admin-users": return <AdminUsers />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <div className="flex-1">
        {isAdminPage ? (
          <AdminLayout>{renderPage()}</AdminLayout>
        ) : (
          renderPage()
        )}
      </div>
      <Footer />
      <CartDrawer />
      <AuthModal />
    </div>
  );
}
