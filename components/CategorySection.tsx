import { FileText, Calendar, BookOpen, Package, ArrowRight } from "lucide-react";
import { forwardRef } from "react";

const categories = [
  {
    icon: FileText,
    title: "Worksheet",
    description: "Template worksheet kreatif untuk berbagai kebutuhan",
    color: "from-pink-400 to-pink-600",
    bgColor: "bg-pink-50",
    count: "200+"
  },
  {
    icon: Calendar,
    title: "Digital Planner",
    description: "Planner digital untuk meningkatkan produktivitas",
    color: "from-purple-400 to-purple-600",
    bgColor: "bg-purple-50",
    count: "150+"
  },
  {
    icon: BookOpen,
    title: "Ebook Anak",
    description: "Ebook edukatif dan menarik untuk anak-anak",
    color: "from-blue-400 to-blue-600",
    bgColor: "bg-blue-50",
    count: "150+"
  },
  {
    icon: Package,
    title: "Bundle",
    description: "Paket hemat produk digital pilihan",
    color: "from-orange-400 to-orange-600",
    bgColor: "bg-orange-50",
    count: "50+"
  }
];

interface CategorySectionProps {
  onCategoryClick: (category: string) => void;
}

export const CategorySection = forwardRef<HTMLElement, CategorySectionProps>(
  ({ onCategoryClick }, ref) => {
    return (
      <section ref={ref} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-4">
              Kategori Produk
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Pilih kategori yang sesuai dengan kebutuhan Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div 
                  key={index}
                  onClick={() => onCategoryClick(category.title)}
                  className="group bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 hover:-translate-y-2"
                >
                  <div className={`w-16 h-16 ${category.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <div className={`w-8 h-8 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  
                  <h3 className="mb-3">{category.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{category.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{category.count} produk</span>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-pink-500 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
);

CategorySection.displayName = "CategorySection";