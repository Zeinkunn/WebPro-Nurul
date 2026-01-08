import { X, FileText, Calendar, BookOpen, Package } from "lucide-react";

interface CategoriesProps {
  isOpen: boolean;
  onClose: () => void;
  onCategoryClick: (category: string) => void;
}

export function Categories({ isOpen, onClose, onCategoryClick }: CategoriesProps) {
  if (!isOpen) return null;

  const categories = [
    {
      name: "Worksheet",
      description: "Template worksheet untuk berbagai kebutuhan belajar dan produktivitas",
      icon: FileText,
      color: "from-pink-500 to-rose-500",
      bgColor: "from-pink-50 to-rose-50",
      count: "3 produk"
    },
    {
      name: "Digital Planner",
      description: "Planner digital aesthetic untuk mengatur jadwal dan aktivitas harian",
      icon: Calendar,
      color: "from-purple-500 to-indigo-500",
      bgColor: "from-purple-50 to-indigo-50",
      count: "3 produk"
    },
    {
      name: "Ebook Anak",
      description: "Ebook edukatif dan menarik untuk anak-anak dengan desain colorful",
      icon: BookOpen,
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50",
      count: "2 produk"
    },
    {
      name: "Bundle",
      description: "Paket bundling produk dengan harga spesial dan hemat",
      icon: Package,
      color: "from-orange-500 to-amber-500",
      bgColor: "from-orange-50 to-amber-50",
      count: "2 produk"
    }
  ];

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
          className="bg-white rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Kategori Produk
              </h2>
              <p className="text-sm text-gray-500 mt-1">Jelajahi produk berdasarkan kategori</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="p-6">
            <div className="grid md:grid-cols-2 gap-6">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.name}
                    onClick={() => {
                      onCategoryClick(category.name);
                      onClose();
                    }}
                    className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border-2 border-gray-100 hover:border-pink-300 transition-all hover:shadow-lg text-left"
                  >
                    <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${category.bgColor} mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-8 h-8 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`} style={{ 
                        fill: 'url(#gradient)',
                        stroke: 'currentColor'
                      }} />
                    </div>
                    
                    <h3 className="text-gray-900 mb-2">{category.name}</h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {category.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{category.count}</span>
                      <span className="text-sm text-pink-500 group-hover:translate-x-1 transition-transform">
                        Lihat Produk →
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Additional Info */}
            <div className="mt-8 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 rounded-xl p-6 text-center">
              <p className="text-gray-700 mb-2">Tidak menemukan yang Anda cari?</p>
              <p className="text-sm text-gray-600 mb-4">
                Kami terus menambahkan produk baru setiap minggu. Ikuti kami untuk update terbaru!
              </p>
              <button 
                onClick={onClose}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-2 rounded-full text-sm hover:shadow-lg transition-all"
              >
                Lihat Semua Produk
              </button>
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
