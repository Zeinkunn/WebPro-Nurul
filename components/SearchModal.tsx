import { X, Search, TrendingUp, Star } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Product {
  id: number;
  title: string;
  category: string;
  price: string;
  rating: number;
  image: string;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onProductClick: (product: Product) => void;
}

export function SearchModal({ isOpen, onClose, products, onProductClick }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches] = useState([
    "Digital Planner",
    "Worksheet",
    "Bundle Hemat"
  ]);

  if (!isOpen) return null;

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const popularProducts = products.slice(0, 4);

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20">
        <div 
          className="bg-white rounded-2xl w-full max-w-3xl max-h-[80vh] overflow-hidden animate-slide-down"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari produk, kategori..."
                  autoFocus
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="overflow-y-auto max-h-[calc(80vh-100px)]">
            {/* Search Results */}
            {searchQuery ? (
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-gray-900 mb-1">Hasil Pencarian</h3>
                  <p className="text-sm text-gray-500">
                    {filteredProducts.length} produk ditemukan
                  </p>
                </div>

                {filteredProducts.length > 0 ? (
                  <div className="space-y-3">
                    {filteredProducts.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => {
                          onProductClick(product);
                          onClose();
                        }}
                        className="w-full flex items-center gap-4 p-3 hover:bg-pink-50 rounded-xl transition-colors group"
                      >
                        <ImageWithFallback 
                          src={product.image}
                          alt={product.title}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1 text-left">
                          <h4 className="text-sm text-gray-900 mb-1 line-clamp-1 group-hover:text-pink-500 transition-colors">
                            {product.title}
                          </h4>
                          <p className="text-xs text-gray-500 mb-1">{product.category}</p>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              <span className="text-xs text-gray-600">{product.rating}</span>
                            </div>
                            <span className="text-sm text-pink-600">{product.price}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Search className="w-10 h-10 text-gray-300" />
                    </div>
                    <p className="text-gray-500">Produk tidak ditemukan</p>
                    <p className="text-sm text-gray-400 mt-1">
                      Coba kata kunci lain
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Recent Searches */}
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-gray-900 mb-4">Pencarian Terakhir</h3>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((search, index) => (
                      <button
                        key={index}
                        onClick={() => setSearchQuery(search)}
                        className="px-4 py-2 bg-gray-100 hover:bg-pink-50 text-gray-700 hover:text-pink-600 text-sm rounded-full transition-colors"
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Popular Products */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-5 h-5 text-pink-500" />
                    <h3 className="text-gray-900">Produk Populer</h3>
                  </div>
                  <div className="space-y-3">
                    {popularProducts.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => {
                          onProductClick(product);
                          onClose();
                        }}
                        className="w-full flex items-center gap-4 p-3 hover:bg-pink-50 rounded-xl transition-colors group"
                      >
                        <ImageWithFallback 
                          src={product.image}
                          alt={product.title}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1 text-left">
                          <h4 className="text-sm text-gray-900 mb-1 line-clamp-1 group-hover:text-pink-500 transition-colors">
                            {product.title}
                          </h4>
                          <p className="text-xs text-gray-500 mb-1">{product.category}</p>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              <span className="text-xs text-gray-600">{product.rating}</span>
                            </div>
                            <span className="text-sm text-pink-600">{product.price}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slide-down {
          from {
            transform: translateY(-20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-down {
          animation: slide-down 0.2s ease-out;
        }
      `}</style>
    </>
  );
}
