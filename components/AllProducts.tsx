import { X, Star, Download, Heart, ShoppingCart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

interface Product {
  id: number;
  title: string;
  category: string;
  price: string;
  originalPrice: string;
  rating: number;
  reviews: number;
  downloads: string;
  image: string;
  badge: string;
}

interface AllProductsProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  favorites: Product[];
  onToggleFavorite: (product: Product) => void;
}

export function AllProducts({
  isOpen,
  onClose,
  products,
  onProductClick,
  onAddToCart,
  favorites,
  onToggleFavorite
}: AllProductsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  if (!isOpen) return null;

  const categories = ["Semua", "Worksheet", "Digital Planner", "Ebook Anak", "Bundle"];
  
  const filteredProducts = selectedCategory === "Semua" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div 
          className="bg-white rounded-2xl w-full max-w-7xl max-h-[90vh] overflow-hidden flex flex-col animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                  Semua Produk
                </h2>
                <p className="text-sm text-gray-500 mt-1">{filteredProducts.length} produk tersedia</p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1 overflow-y-auto p-6">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-24 h-24 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mb-4">
                  <ShoppingCart className="w-12 h-12 text-pink-300" />
                </div>
                <h3 className="text-gray-900 mb-2">Tidak Ada Produk</h3>
                <p className="text-gray-500 text-sm">
                  Belum ada produk di kategori ini
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => {
                  const isFavorite = favorites.some((item) => item.id === product.id);
                  
                  return (
                    <div 
                      key={product.id}
                      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                    >
                      <div 
                        className="relative overflow-hidden cursor-pointer"
                        onClick={() => {
                          onProductClick(product);
                          onClose();
                        }}
                      >
                        <ImageWithFallback 
                          src={product.image}
                          alt={product.title}
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-3 left-3 bg-pink-500 text-white text-xs px-3 py-1 rounded-full">
                          {product.badge}
                        </div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(product);
                          }}
                          className={`absolute top-3 right-3 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all ${
                            isFavorite 
                              ? 'bg-pink-50 opacity-100' 
                              : 'bg-white/90 hover:bg-white'
                          }`}
                        >
                          <Heart 
                            className={`w-4 h-4 ${
                              isFavorite 
                                ? 'fill-pink-500 text-pink-500' 
                                : 'text-pink-500'
                            }`}
                          />
                        </button>
                      </div>

                      <div 
                        className="p-5 cursor-pointer"
                        onClick={() => {
                          onProductClick(product);
                          onClose();
                        }}
                      >
                        <div className="text-xs text-purple-500 mb-2">{product.category}</div>
                        <h3 className="text-gray-900 mb-3 line-clamp-2 min-h-[3rem]">{product.title}</h3>
                        
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i}
                                className={`w-3.5 h-3.5 ${
                                  i < Math.floor(product.rating)
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-gray-600">{product.rating}</span>
                          <span className="text-xs text-gray-400">({product.reviews})</span>
                        </div>

                        <div className="flex items-center gap-2 mb-4 text-xs text-gray-500">
                          <Download className="w-3.5 h-3.5" />
                          <span>{product.downloads}</span>
                        </div>

                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <div className="text-pink-600 mb-1">{product.price}</div>
                            <div className="text-xs text-gray-400 line-through">{product.originalPrice}</div>
                          </div>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              onAddToCart(product);
                            }}
                            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm px-4 py-2 rounded-full hover:shadow-lg transition-all"
                          >
                            Beli
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            transform: scale(0.95);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </>
  );
}
