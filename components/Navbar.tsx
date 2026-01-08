import { ShoppingCart, Menu, Search, Package, User } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onOrdersClick: () => void;
  onHomeClick: () => void;
  onProductsClick: () => void;
  onCategoriesClick: () => void;
  onAboutClick: () => void;
  onSearchClick: () => void;
  onProfileClick: () => void;
  isLoggedIn?: boolean;
  profileImage?: string;
  userName?: string;
  userRole?: string;
}

export function Navbar({
  cartCount,
  onCartClick,
  onOrdersClick,
  onHomeClick,
  onProductsClick,
  onCategoriesClick,
  onAboutClick,
  onSearchClick,
  onProfileClick,
  isLoggedIn = false,
  profileImage,
  userName = "User",
  userRole = "customer"
}: NavbarProps) {
  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Profile Button - Replaces Logo */}
          <button
            onClick={onProfileClick}
            className="flex items-center gap-3 hover:bg-pink-50 rounded-full px-3 py-1.5 transition-colors group"
          >
            {isLoggedIn && profileImage ? (
              <img
                src={profileImage}
                alt={userName}
                className="w-10 h-10 rounded-full object-cover border-2 border-pink-200 group-hover:border-pink-400 transition-colors"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
            )}
            <div className="text-left">
              {isLoggedIn ? (
                <>
                  <p className="text-sm text-gray-900 group-hover:text-pink-500 transition-colors">
                    {userName}
                  </p>
                  <p className="text-xs text-gray-500">Profil Saya</p>
                </>
              ) : (
                <>
                  <p className="text-sm text-gray-900 group-hover:text-pink-500 transition-colors">
                    Guest
                  </p>
                  <p className="text-xs text-gray-500">Login/Register</p>
                </>
              )}
            </div>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {userRole === 'admin' && (
              <a
                href="/admin"
                className="font-semibold text-pink-600 hover:text-pink-700 transition-colors"
              >
                Admin Dashboard
              </a>
            )}
            <button
              onClick={onHomeClick}
              className="text-gray-700 hover:text-pink-500 transition-colors"
            >
              Home
            </button>
            <button
              onClick={onProductsClick}
              className="text-gray-700 hover:text-pink-500 transition-colors"
            >
              Produk
            </button>
            <button
              onClick={onCategoriesClick}
              className="text-gray-700 hover:text-pink-500 transition-colors"
            >
              Kategori
            </button>
            <button
              onClick={onAboutClick}
              className="text-gray-700 hover:text-pink-500 transition-colors"
            >
              Tentang
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onSearchClick}
              className="p-2 hover:bg-pink-50 rounded-full transition-colors"
            >
              <Search className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={onOrdersClick}
              className="p-2 hover:bg-pink-50 rounded-full transition-colors relative"
            >
              <Package className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={onCartClick}
              className="p-2 hover:bg-pink-50 rounded-full transition-colors relative"
            >
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 text-white text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}