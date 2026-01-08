import { X, Star, Download, Heart, ShoppingCart, Share2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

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
  description?: string;
  features?: string[];
  includes?: string[];
}

interface ProductDetailProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  isFavorite: boolean;
  onToggleFavorite: (product: Product) => void;
}

export function ProductDetail({ 
  product, 
  isOpen, 
  onClose, 
  onAddToCart,
  isFavorite,
  onToggleFavorite
}: ProductDetailProps) {
  if (!isOpen || !product) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div 
          className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors z-10"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>

          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Left: Image */}
            <div className="relative">
              <ImageWithFallback 
                src={product.image}
                alt={product.title}
                className="w-full h-96 object-cover rounded-xl"
              />
              <div className="absolute top-4 left-4 bg-pink-500 text-white text-xs px-3 py-1 rounded-full">
                {product.badge}
              </div>
            </div>

            {/* Right: Details */}
            <div className="flex flex-col">
              <div className="text-xs text-purple-500 mb-2">{product.category}</div>
              <h2 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-4">
                {product.title}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm">{product.rating}</span>
                <span className="text-xs text-gray-500">({product.reviews} ulasan)</span>
              </div>

              {/* Downloads */}
              <div className="flex items-center gap-2 mb-6 text-sm text-gray-600">
                <Download className="w-4 h-4" />
                <span>{product.downloads} downloads</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-pink-600">{product.price}</span>
                <span className="text-gray-400 line-through">{product.originalPrice}</span>
                <span className="bg-pink-100 text-pink-600 text-xs px-2 py-1 rounded-full">
                  Hemat {Math.round((1 - parseInt(product.price.replace(/[^0-9]/g, "")) / parseInt(product.originalPrice.replace(/[^0-9]/g, ""))) * 100)}%
                </span>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-gray-900 mb-2">Deskripsi</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {product.description || `${product.title} adalah produk digital berkualitas tinggi yang dirancang khusus untuk meningkatkan produktivitas dan kreativitas Anda. Dengan desain aesthetic dan modern, produk ini sangat cocok untuk berbagai kebutuhan.`}
                </p>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-gray-900 mb-2">Fitur Unggulan</h3>
                <ul className="space-y-2">
                  {(product.features || [
                    "Desain aesthetic dan modern",
                    "Format digital siap pakai",
                    "Mudah diedit dan disesuaikan",
                    "Kualitas premium"
                  ]).map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-1.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What's Included */}
              <div className="mb-6">
                <h3 className="text-gray-900 mb-2">Yang Anda Dapatkan</h3>
                <ul className="space-y-2">
                  {(product.includes || [
                    "File PDF berkualitas tinggi",
                    "Panduan penggunaan lengkap",
                    "Update gratis selamanya",
                    "Support customer 24/7"
                  ]).map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-1.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="mt-auto pt-6 border-t border-gray-100">
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      onAddToCart(product);
                      onClose();
                    }}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-full hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Tambah ke Keranjang
                  </button>
                  <button
                    onClick={() => onToggleFavorite(product)}
                    className={`p-3 rounded-full border-2 transition-all ${
                      isFavorite
                        ? 'bg-pink-50 border-pink-500'
                        : 'border-gray-200 hover:border-pink-300'
                    }`}
                  >
                    <Heart 
                      className={`w-5 h-5 ${
                        isFavorite 
                          ? 'fill-pink-500 text-pink-500' 
                          : 'text-gray-400'
                      }`}
                    />
                  </button>
                  <button className="p-3 rounded-full border-2 border-gray-200 hover:border-purple-300 transition-all">
                    <Share2 className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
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
