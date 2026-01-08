import { X, Package, Clock, CheckCircle, XCircle, Download } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Order {
  id: number;
  items: any[];
  total: number;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
  };
  paymentMethod: string;
  status: "pending" | "processing" | "completed" | "cancelled";
  createdAt: string;
}

interface OrdersProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  onCompleteOrder: (orderId: number) => void;
  onCancelOrder: (orderId: number) => void;
}

export function Orders({ isOpen, onClose, orders, onCompleteOrder, onCancelOrder }: OrdersProps) {
  if (!isOpen) return null;

  const formatPrice = (price: number) => {
    return `Rp ${price.toLocaleString("id-ID")}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "pending":
        return {
          icon: Clock,
          text: "Menunggu Pembayaran",
          color: "text-yellow-600",
          bg: "bg-yellow-100"
        };
      case "processing":
        return {
          icon: Package,
          text: "Sedang Diproses",
          color: "text-blue-600",
          bg: "bg-blue-100"
        };
      case "completed":
        return {
          icon: CheckCircle,
          text: "Selesai",
          color: "text-green-600",
          bg: "bg-green-100"
        };
      case "cancelled":
        return {
          icon: XCircle,
          text: "Dibatalkan",
          color: "text-red-600",
          bg: "bg-red-100"
        };
      default:
        return {
          icon: Clock,
          text: "Unknown",
          color: "text-gray-600",
          bg: "bg-gray-100"
        };
    }
  };

  const getPaymentMethodName = (method: string) => {
    switch (method) {
      case "transfer":
        return "Transfer Bank";
      case "ewallet":
        return "E-Wallet";
      case "card":
        return "Kartu Kredit/Debit";
      default:
        return method;
    }
  };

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
          className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5 text-pink-500" />
              <h2 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Pesanan Saya
              </h2>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Orders List */}
          <div className="flex-1 overflow-y-auto p-6">
            {orders.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-24 h-24 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Package className="w-12 h-12 text-pink-300" />
                </div>
                <h3 className="text-gray-900 mb-2">Belum Ada Pesanan</h3>
                <p className="text-gray-500 text-sm">
                  Pesanan Anda akan muncul di sini setelah checkout
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => {
                  const statusInfo = getStatusInfo(order.status);
                  const StatusIcon = statusInfo.icon;

                  return (
                    <div 
                      key={order.id}
                      className="bg-gray-50 rounded-xl p-5 border border-gray-100"
                    >
                      {/* Order Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="text-sm text-gray-600 mb-1">
                            Order #{order.id}
                          </div>
                          <div className="text-xs text-gray-500">
                            {formatDate(order.createdAt)}
                          </div>
                        </div>
                        <div className={`${statusInfo.bg} ${statusInfo.color} px-3 py-1 rounded-full flex items-center gap-1.5 text-xs`}>
                          <StatusIcon className="w-3.5 h-3.5" />
                          {statusInfo.text}
                        </div>
                      </div>

                      {/* Order Items */}
                      <div className="space-y-3 mb-4">
                        {order.items.map((item) => {
                          const priceNumber = parseInt(item.price.replace(/[^0-9]/g, ""));
                          const itemTotal = priceNumber * item.quantity;
                          
                          return (
                            <div key={item.id} className="flex gap-3 bg-white rounded-lg p-3">
                              <ImageWithFallback 
                                src={item.image}
                                alt={item.title}
                                className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <h4 className="text-sm mb-1 line-clamp-1">{item.title}</h4>
                                <p className="text-xs text-purple-500 mb-1">{item.category}</p>
                                <div className="flex items-center justify-between">
                                  <span className="text-xs text-gray-500">Qty: {item.quantity}</span>
                                  <span className="text-sm text-pink-600">{formatPrice(itemTotal)}</span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Order Footer */}
                      <div className="border-t border-gray-200 pt-4 space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Metode Pembayaran</span>
                          <span className="text-gray-900">{getPaymentMethodName(order.paymentMethod)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-900">Total Pembayaran</span>
                          <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                            {formatPrice(order.total)}
                          </span>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2 mt-4">
                          {order.status === "pending" && (
                            <>
                              <button
                                onClick={() => onCompleteOrder(order.id)}
                                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm py-2 rounded-full hover:shadow-lg transition-all"
                              >
                                Konfirmasi Pembayaran
                              </button>
                              <button
                                onClick={() => onCancelOrder(order.id)}
                                className="flex-1 border-2 border-gray-200 text-gray-700 text-sm py-2 rounded-full hover:bg-gray-50 transition-all"
                              >
                                Batalkan
                              </button>
                            </>
                          )}
                          {order.status === "processing" && (
                            <button
                              onClick={() => onCompleteOrder(order.id)}
                              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white text-sm py-2 rounded-full hover:shadow-lg transition-all flex items-center justify-center gap-2"
                            >
                              <CheckCircle className="w-4 h-4" />
                              Pesanan Selesai
                            </button>
                          )}
                          {order.status === "completed" && (
                            <button
                              className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm py-2 rounded-full hover:shadow-lg transition-all flex items-center justify-center gap-2"
                            >
                              <Download className="w-4 h-4" />
                              Download Produk
                            </button>
                          )}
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
