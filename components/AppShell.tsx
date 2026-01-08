'use client';

import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { CategorySection } from "./CategorySection";
import { FeaturedProducts } from "./FeaturedProducts";
import { Footer } from "./Footer";
import { Cart } from "./Cart";
import { ProductDetail } from "./ProductDetail";
import { Checkout } from "./Checkout";
import { Orders } from "./Orders";
import { CategoryProducts } from "./CategoryProducts";
import { AllProducts } from "./AllProducts";
import { About } from "./About";
import { Contact } from "./Contact";
import { Categories } from "./Categories";
import { SearchModal } from "./SearchModal";
import { Profile } from "./Profile";
import { useState, useRef, useEffect } from "react";
import { addToCart as addToCartAction, getCart, updateCartItem, deleteCartItem } from "@/lib/actions";

interface AppShellProps {
    initialProducts: any[];
    user?: any;
}

export default function AppShell({ initialProducts, user }: AppShellProps) {
    const [products] = useState<any[]>(initialProducts);
    const [cartItems, setCartItems] = useState<any[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
    const [favorites, setFavorites] = useState<any[]>([]);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [isOrdersOpen, setIsOrdersOpen] = useState(false);
    const [orders, setOrders] = useState<any[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [isAllProductsOpen, setIsAllProductsOpen] = useState(false);
    const [isAboutOpen, setIsAboutOpen] = useState(false);
    const [isContactOpen, setIsContactOpen] = useState(false);
    const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    // Profile state
    const [isLoggedIn, setIsLoggedIn] = useState(user ? true : false);
    const [profileImage, setProfileImage] = useState("");
    const [userName, setUserName] = useState(user?.name || "Guest");
    const [userRole, setUserRole] = useState(user?.role || "customer");

    const categorySectionRef = useRef<HTMLElement>(null);

    // Sync user state from props (Server Side Source of Truth)
    useEffect(() => {
        const loggedIn = user ? true : false;
        setIsLoggedIn(loggedIn);
        setUserName(user?.name || "Guest");
        setUserRole(user?.role || "customer");
        // If logged in, fetch cart
        if (loggedIn) {
            getCart().then(items => setCartItems(items));
        } else {
            setCartItems([]);
        }
    }, [user]);

    const addToCart = async (product: any) => {
        if (!isLoggedIn) {
            // Option: Redirect to login or show verify
            alert("Silakan login untuk berbelanja");
            return;
        }

        // Optimistic UI could be here, but for simplicity let's await
        console.log("AppShell: addToCart called for", product.id);
        const res = await addToCartAction(product.id);
        console.log("AppShell: addToCart result", res);

        const items = await getCart();
        console.log("AppShell: getCart result", items);
        setCartItems(items);
        setIsCartOpen(true);
    };

    const updateQuantity = async (id: number, quantity: number) => {
        await updateCartItem(id, quantity);
        const items = await getCart();
        setCartItems(items);
    };

    const removeItem = async (id: number) => {
        await deleteCartItem(id);
        const items = await getCart();
        setCartItems(items);
    };

    const toggleSelect = (id: number) => {
        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, selected: !item.selected } : item
            )
        );
    };

    const toggleSelectAll = () => {
        const allSelected = cartItems.every((item) => item.selected);
        setCartItems((prev) =>
            prev.map((item) => ({ ...item, selected: !allSelected }))
        );
    };

    const removeSelected = () => {
        setCartItems((prev) => prev.filter((item) => !item.selected));
    };

    const handleCheckout = () => {
        setIsCartOpen(false);
        setIsCheckoutOpen(true);
    };

    const handleCheckoutComplete = (orderData: any) => {
        // Add order to orders list
        setOrders((prev) => [orderData, ...prev]);

        // Remove purchased items from cart
        const purchasedIds = orderData.items.map((item: any) => item.id);
        setCartItems((prev) => prev.filter((item) => !purchasedIds.includes(item.id)));

        // Close checkout and open orders
        setIsCheckoutOpen(false);
        setTimeout(() => {
            setIsOrdersOpen(true);
        }, 500);
    };

    const handleCompleteOrder = (orderId: number) => {
        setOrders((prev) =>
            prev.map((order) => {
                if (order.id === orderId) {
                    // If pending, move to processing; if processing, move to completed
                    const newStatus = order.status === "pending" ? "processing" : "completed";
                    return { ...order, status: newStatus };
                }
                return order;
            })
        );
    };

    const handleCancelOrder = (orderId: number) => {
        setOrders((prev) =>
            prev.map((order) =>
                order.id === orderId ? { ...order, status: "cancelled" } : order
            )
        );
    };

    const toggleFavorite = (product: any) => {
        setFavorites((prev) => {
            const isFavorite = prev.some((item) => item.id === product.id);
            if (isFavorite) {
                return prev.filter((item) => item.id !== product.id);
            } else {
                return [...prev, product];
            }
        });
    };

    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const scrollToCategories = () => {
        categorySectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleProfileUpdate = (data: { isLoggedIn: boolean; profileImage: string; userName: string }) => {
        setIsLoggedIn(data.isLoggedIn);
        setProfileImage(data.profileImage);
        setUserName(data.userName);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
            <Navbar
                cartCount={cartCount}
                onCartClick={() => setIsCartOpen(true)}
                onOrdersClick={() => setIsOrdersOpen(true)}
                onHomeClick={scrollToTop}
                onProductsClick={() => setIsAllProductsOpen(true)}
                onCategoriesClick={scrollToCategories}
                onAboutClick={() => setIsAboutOpen(true)}
                onSearchClick={() => setIsSearchOpen(true)}
                onProfileClick={() => setIsProfileOpen(true)}
                isLoggedIn={isLoggedIn}
                profileImage={profileImage}
                userName={userName}
                userRole={userRole}
            />
            <Hero />
            <CategorySection
                ref={categorySectionRef}
                onCategoryClick={setSelectedCategory}
            />
            <FeaturedProducts
                products={products}
                onAddToCart={addToCart}
                onProductClick={setSelectedProduct}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onSeeAll={() => setIsAllProductsOpen(true)}
            />
            <Footer
                onCategoryClick={setSelectedCategory}
                onAboutClick={() => setIsAboutOpen(true)}
                onContactClick={() => setIsContactOpen(true)}
            />
            <Cart
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                items={cartItems}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeItem}
                onToggleSelect={toggleSelect}
                onToggleSelectAll={toggleSelectAll}
                onRemoveSelected={removeSelected}
                onCheckout={handleCheckout}
            />
            <ProductDetail
                product={selectedProduct}
                isOpen={selectedProduct !== null}
                onClose={() => setSelectedProduct(null)}
                onAddToCart={addToCart}
                isFavorite={favorites.some((item) => item.id === selectedProduct?.id)}
                onToggleFavorite={toggleFavorite}
            />
            <Checkout
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                items={cartItems}
                onCheckoutComplete={handleCheckoutComplete}
            />
            <Orders
                isOpen={isOrdersOpen}
                onClose={() => setIsOrdersOpen(false)}
                orders={orders}
                onCompleteOrder={handleCompleteOrder}
                onCancelOrder={handleCancelOrder}
            />
            <CategoryProducts
                isOpen={selectedCategory !== null}
                onClose={() => setSelectedCategory(null)}
                category={selectedCategory || ""}
                products={products}
                onProductClick={(product) => {
                    setSelectedProduct(product);
                    setSelectedCategory(null);
                }}
                onAddToCart={addToCart}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
            />
            <AllProducts
                isOpen={isAllProductsOpen}
                onClose={() => setIsAllProductsOpen(false)}
                products={products}
                onProductClick={(product) => {
                    setSelectedProduct(product);
                    setIsAllProductsOpen(false);
                }}
                onAddToCart={addToCart}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
            />
            <About
                isOpen={isAboutOpen}
                onClose={() => setIsAboutOpen(false)}
            />
            <Contact
                isOpen={isContactOpen}
                onClose={() => setIsContactOpen(false)}
            />
            <Categories
                isOpen={isCategoriesOpen}
                onClose={() => setIsCategoriesOpen(false)}
                onCategoryClick={(category) => {
                    setSelectedCategory(category);
                    setIsCategoriesOpen(false);
                }}
            />
            <SearchModal
                isOpen={isSearchOpen}
                onClose={() => setIsSearchOpen(false)}
                products={products}
                onProductClick={(product) => {
                    setSelectedProduct(product);
                    setIsSearchOpen(false);
                }}
            />
            <Profile
                isOpen={isProfileOpen}
                onClose={() => setIsProfileOpen(false)}
                onOrdersClick={() => {
                    setIsProfileOpen(false);
                    setIsOrdersOpen(true);
                }}
                favorites={favorites}
                onProductClick={(product) => {
                    setSelectedProduct(product);
                    setIsProfileOpen(false);
                }}
                onProfileUpdate={handleProfileUpdate}
                isLoggedIn={isLoggedIn}
                user={{
                    name: userName,
                    email: user?.email || "", // We'll need to add email to session later for this to be populated
                    role: userRole
                }}
            />
        </div>
    );
}
