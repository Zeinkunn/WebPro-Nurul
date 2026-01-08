import { X, Heart, Award, Users, Zap } from "lucide-react";

interface AboutProps {
  isOpen: boolean;
  onClose: () => void;
}

export function About({ isOpen, onClose }: AboutProps) {
  if (!isOpen) return null;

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
          className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              Tentang CanvAesthetic
            </h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="p-6">
            {/* Hero Section */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full mb-4">
                <Heart className="w-10 h-10 text-pink-500" />
              </div>
              <p className="text-gray-600 max-w-2xl mx-auto">
                CanvAesthetic adalah platform digital marketplace yang menyediakan berbagai produk digital berkualitas tinggi untuk meningkatkan kreativitas dan produktivitas Anda.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-pink-50 rounded-xl p-6">
                <h3 className="text-gray-900 mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-pink-500" />
                  Misi Kami
                </h3>
                <p className="text-gray-600 text-sm">
                  Memudahkan akses terhadap produk digital berkualitas dengan harga terjangkau, membantu setiap orang untuk lebih produktif dan kreatif dalam kehidupan sehari-hari.
                </p>
              </div>

              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="text-gray-900 mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-500" />
                  Visi Kami
                </h3>
                <p className="text-gray-600 text-sm">
                  Menjadi platform digital marketplace terpercaya di Indonesia yang menghadirkan produk-produk aesthetic dan fungsional untuk berbagai kebutuhan.
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h3 className="text-gray-900 mb-4 text-center">Mengapa Memilih Kami?</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="text-center p-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-100 to-pink-50 rounded-full mb-3">
                    <Award className="w-8 h-8 text-pink-500" />
                  </div>
                  <h4 className="text-sm mb-2">Kualitas Terjamin</h4>
                  <p className="text-xs text-gray-600">
                    Semua produk telah melalui kurasi ketat untuk memastikan kualitas terbaik
                  </p>
                </div>

                <div className="text-center p-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-50 rounded-full mb-3">
                    <Zap className="w-8 h-8 text-purple-500" />
                  </div>
                  <h4 className="text-sm mb-2">Instant Download</h4>
                  <p className="text-xs text-gray-600">
                    Dapatkan produk langsung setelah pembayaran tanpa perlu menunggu
                  </p>
                </div>

                <div className="text-center p-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full mb-3">
                    <Users className="w-8 h-8 text-blue-500" />
                  </div>
                  <h4 className="text-sm mb-2">Customer Support</h4>
                  <p className="text-xs text-gray-600">
                    Tim support kami siap membantu Anda 24/7 untuk semua pertanyaan
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 rounded-xl p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-1">
                    10,000+
                  </div>
                  <div className="text-xs text-gray-600">Produk Terjual</div>
                </div>
                <div>
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-1">
                    5,000+
                  </div>
                  <div className="text-xs text-gray-600">Customer Happy</div>
                </div>
                <div>
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-1">
                    4.9/5.0
                  </div>
                  <div className="text-xs text-gray-600">Rating</div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 text-center">
              <p className="text-gray-600 text-sm mb-4">
                Siap untuk mulai berkreasi dan lebih produktif?
              </p>
              <button
                onClick={onClose}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all"
              >
                Jelajahi Produk Kami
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
