import {
  Instagram,
  Facebook,
  Twitter,
  Mail,
  ShoppingBag,
} from "lucide-react";

interface FooterProps {
  onCategoryClick: (category: string) => void;
  onAboutClick: () => void;
  onContactClick: () => void;
}

export function Footer({ onCategoryClick, onAboutClick, onContactClick }: FooterProps) {
  return (
    <footer className="bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ShoppingBag className="h-8 w-8 text-pink-500" />
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                CanvAesthetic
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Menyediakan produk digital berkualitas untuk
              kreativitas dan produktivitas Anda.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-pink-50 transition-colors"
              >
                <Instagram className="w-4 h-4 text-pink-500" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-pink-50 transition-colors"
              >
                <Facebook className="w-4 h-4 text-pink-500" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-pink-50 transition-colors"
              >
                <Twitter className="w-4 h-4 text-pink-500" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-gray-900">Produk</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => onCategoryClick("Worksheet")}
                  className="text-gray-600 hover:text-pink-500 transition-colors"
                >
                  Worksheet
                </button>
              </li>
              <li>
                <button
                  onClick={() => onCategoryClick("Digital Planner")}
                  className="text-gray-600 hover:text-pink-500 transition-colors"
                >
                  Digital Planner
                </button>
              </li>
              <li>
                <button
                  onClick={() => onCategoryClick("Ebook Anak")}
                  className="text-gray-600 hover:text-pink-500 transition-colors"
                >
                  Ebook Anak
                </button>
              </li>
              <li>
                <button
                  onClick={() => onCategoryClick("Bundle")}
                  className="text-gray-600 hover:text-pink-500 transition-colors"
                >
                  Bundle
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-gray-900">Perusahaan</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={onAboutClick}
                  className="text-gray-600 hover:text-pink-500 transition-colors"
                >
                  Tentang Kami
                </button>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-pink-500 transition-colors"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-pink-500 transition-colors"
                >
                  Karir
                </a>
              </li>
              <li>
                <button
                  onClick={onContactClick}
                  className="text-gray-600 hover:text-pink-500 transition-colors"
                >
                  Kontak
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-gray-900">Newsletter</h4>
            <p className="text-gray-600 text-sm mb-4">
              Dapatkan update produk terbaru dan penawaran
              spesial
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email Anda"
                className="flex-1 px-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-pink-300 text-sm"
              />
              <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-2 rounded-full hover:shadow-lg transition-all">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-pink-200 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            © 2025 CanvAesthetic. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-600">
            <a
              href="#"
              className="hover:text-pink-500 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-pink-500 transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}