import { ArrowRight, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-600 px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4" />
              <span>Produk Digital Terbaik</span>
            </div>
            
            <h1 className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Wujudkan Kreativitas dengan Produk Digital Kami
            </h1>
            
            <p className="text-gray-600 max-w-lg">
              Temukan koleksi worksheet, digital planner, dan ebook anak yang dirancang khusus untuk membantu produktivitas dan kreativitas Anda setiap hari.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all flex items-center justify-center gap-2 group">
                Jelajahi Produk
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-pink-300 text-pink-600 px-8 py-3 rounded-full hover:bg-pink-50 transition-all">
                Lihat Demo
              </button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-pink-500">500+</div>
                <div className="text-gray-600 text-sm">Produk Digital</div>
              </div>
              <div>
                <div className="text-purple-500">10K+</div>
                <div className="text-gray-600 text-sm">Pengguna Puas</div>
              </div>
              <div>
                <div className="text-blue-500">4.9★</div>
                <div className="text-gray-600 text-sm">Rating</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300 rounded-3xl blur-3xl opacity-30"></div>
            <div className="relative">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1644337540803-2b2fb3cebf12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZGVzayUyMHNldHVwfGVufDF8fHx8MTc2NTA4MTQ1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Hero Image"
                className="rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
