import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CartItem {
  id: number;
  title: string;
  category: string;
  price: string;
  image: string;
  quantity: number;
  selected?: boolean;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
  onToggleSelect: (id: number) => void;
  onToggleSelectAll: () => void;
  onRemoveSelected: () => void;
  onCheckout: () => void;
}

export function Cart({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemoveItem,
  onToggleSelect,
  onToggleSelectAll,
  onRemoveSelected,
  onCheckout
}: CartProps) {
  // Calculate total for selected items only
  const calculateTotal = () => {
    return items
      .filter(item => item.selected)
      .reduce((total, item) => {
        const priceNumber = parseInt(item.price.replace(/[^0-9]/g, ""));
        return total + (priceNumber * item.quantity);
      }, 0);
  };

  const formatPrice = (price: number) => {
    return `Rp ${price.toLocaleString("id-ID")}`;
  };

  const selectedCount = items.filter(item => item.selected).length;
  const allSelected = items.length > 0 && selectedCount === items.length;

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Cart Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl flex flex-col animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-pink-500" />
            <h2 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              Keranjang Belanja
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Select All & Delete Selected */}
        {items.length > 0 && (
          <div className="flex items-center justify-between px-6 py-3 bg-gray-50 border-b border-gray-200">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox"
                checked={allSelected}
                onChange={onToggleSelectAll}
                className="w-4 h-4 text-pink-500 border-gray-300 rounded focus:ring-pink-500"
              />
              <span className="text-sm text-gray-700">
                Pilih Semua ({items.length})
              </span>
            </label>
            {selectedCount > 0 && (
              <button
                onClick={onRemoveSelected}
                className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" />
                Hapus ({selectedCount})
              </button>
            )}
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="w-12 h-12 text-pink-300" />
              </div>
              <h3 className="text-gray-900 mb-2">Keranjang Kosong</h3>
              <p className="text-gray-500 text-sm">
                Belum ada produk di keranjang Anda
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => {
                const priceNumber = parseInt(item.price.replace(/[^0-9]/g, ""));
                const itemTotal = priceNumber * item.quantity;

                return (
                  <div 
                    key={item.id}
                    className={`bg-gray-50 rounded-xl p-4 border transition-all ${
                      item.selected 
                        ? 'border-pink-300 bg-pink-50/50' 
                        : 'border-gray-100'
                    }`}
                  >
                    <div className="flex gap-3 mb-3">
                      {/* Checkbox */}
                      <input 
                        type="checkbox"
                        checked={item.selected || false}
                        onChange={() => onToggleSelect(item.id)}
                        className="w-4 h-4 text-pink-500 border-gray-300 rounded focus:ring-pink-500 mt-1 flex-shrink-0"
                      />
                      
                      <ImageWithFallback 
                        src={item.image}
                        alt={item.title}
                        className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm mb-1 line-clamp-2">{item.title}</h4>
                        <p className="text-xs text-purple-500 mb-2">{item.category}</p>
                        <p className="text-pink-600 text-sm">{formatPrice(itemTotal)}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between ml-7">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 bg-white rounded-full border border-gray-200 p-1">
                        <button
                          onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-pink-50 transition-colors"
                        >
                          <Minus className="w-3 h-3 text-gray-600" />
                        </button>
                        <span className="text-sm min-w-[20px] text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-pink-50 transition-colors"
                        >
                          <Plus className="w-3 h-3 text-gray-600" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="p-2 hover:bg-red-50 rounded-full transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer with Total and Checkout */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 p-6 bg-gray-50">
            <div className="space-y-3 mb-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">
                  Item dipilih ({selectedCount})
                </span>
                <span className="text-gray-500">
                  {selectedCount} produk
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-900">{formatPrice(calculateTotal())}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-900">Total</span>
                <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                  {formatPrice(calculateTotal())}
                </span>
              </div>
            </div>
            <button 
              onClick={onCheckout}
              className={`w-full py-3 rounded-full transition-all ${
                selectedCount > 0
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:shadow-lg'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              disabled={selectedCount === 0}
            >
              Checkout ({selectedCount})
            </button>
            {selectedCount === 0 && (
              <p className="text-xs text-center text-gray-500 mt-2">
                Pilih produk untuk checkout
              </p>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
}