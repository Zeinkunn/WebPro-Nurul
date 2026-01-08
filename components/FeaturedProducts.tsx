'use client';

import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Star, Download, Heart } from "lucide-react";

interface FeaturedProductsProps {
  products: any[];
  onAddToCart: (product: any) => void;
  onProductClick: (product: any) => void;
  favorites: any[];
  onToggleFavorite: (product: any) => void;
  onSeeAll: () => void;
}

export function FeaturedProducts({
  products,
  onAddToCart,
  onProductClick,
  favorites,
  onToggleFavorite,
  onSeeAll
}: FeaturedProductsProps) {
  // Show only first 4 products
  const displayedProducts = products.slice(0, 4);

  return (
    <section className="py-16 bg-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-2">
              Produk Pilihan
            </h2>
            <p className="text-gray-600">Produk terpopuler dan terlaris minggu ini</p>
          </div>
          <button
            onClick={onSeeAll}
            className="hidden sm:block text-pink-500 hover:text-pink-600 transition-colors"
          >
            Lihat Semua →
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProducts.map((product) => {
            const isFavorite = favorites.some((item) => item.id === product.id);

            return (
              <div
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div
                  className="relative overflow-hidden cursor-pointer"
                  onClick={() => onProductClick(product)}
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
                    className={`absolute top-3 right-3 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all ${isFavorite
                        ? 'bg-pink-50 opacity-100'
                        : 'bg-white/90 hover:bg-white'
                      }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${isFavorite
                          ? 'fill-pink-500 text-pink-500'
                          : 'text-pink-500'
                        }`}
                    />
                  </button>
                </div>

                <div
                  className="p-5 cursor-pointer"
                  onClick={() => onProductClick(product)}
                >
                  <div className="text-xs text-purple-500 mb-2">{product.category}</div>
                  <h3 className="mb-3 line-clamp-1">{product.title}</h3>

                  <div className="flex items-center gap-1 mb-3">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{product.rating}</span>
                    <span className="text-xs text-gray-500">({product.reviews})</span>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-pink-600">{product.price}</span>
                    <span className="text-xs text-gray-400 line-through">{product.originalPrice}</span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Download className="w-3 h-3" />
                      <span>{product.downloads}</span>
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

        {/* Mobile See All Button */}
        <div className="mt-8 sm:hidden flex justify-center">
          <button
            onClick={onSeeAll}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all"
          >
            Lihat Semua Produk
          </button>
        </div>
      </div>
    </section>
  );
}