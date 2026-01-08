import { X, CreditCard, Wallet, Building2, Check } from "lucide-react";
import { useState } from "react";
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

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onCheckoutComplete: (orderData: any) => void;
}

export function Checkout({ isOpen, onClose, items, onCheckoutComplete }: CheckoutProps) {
  const [step, setStep] = useState(1); // 1: Info, 2: Payment, 3: Success
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const selectedItems = items.filter(item => item.selected);
  
  const calculateTotal = () => {
    return selectedItems.reduce((total, item) => {
      const priceNumber = parseInt(item.price.replace(/[^0-9]/g, ""));
      return total + (priceNumber * item.quantity);
    }, 0);
  };

  const formatPrice = (price: number) => {
    return `Rp ${price.toLocaleString("id-ID")}`;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleContinueToPayment = () => {
    if (formData.name && formData.email && formData.phone) {
      setStep(2);
    }
  };

  const handlePayment = () => {
    if (paymentMethod) {
      setIsProcessing(true);
      // Simulate payment processing
      setTimeout(() => {
        const orderData = {
          id: Date.now(),
          items: selectedItems,
          total: calculateTotal(),
          customerInfo: formData,
          paymentMethod,
          status: "pending", // pending, processing, completed, cancelled
          createdAt: new Date().toISOString(),
        };
        onCheckoutComplete(orderData);
        setStep(3);
        setIsProcessing(false);
      }, 2000);
    }
  };

  const handleClose = () => {
    setStep(1);
    setFormData({ name: "", email: "", phone: "" });
    setPaymentMethod("");
    onClose();
  };

  if (!isOpen) return null;

  const total = calculateTotal();

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={step === 3 ? handleClose : undefined}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div 
          className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              {step === 1 && "Informasi Pembeli"}
              {step === 2 && "Metode Pembayaran"}
              {step === 3 && "Pembayaran Berhasil"}
            </h2>
            {step !== 3 && (
              <button 
                onClick={handleClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            )}
          </div>

          <div className="p-6">
            {/* Step 1: Customer Info */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Nama Lengkap</label>
                  <input 
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    placeholder="Masukkan nama lengkap"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Email</label>
                  <input 
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    placeholder="contoh@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">No. Telepon</label>
                  <input 
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    placeholder="08xxxxxxxxxx"
                  />
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                  <h3 className="text-sm text-gray-900">Ringkasan Pesanan</h3>
                  {selectedItems.map((item) => {
                    const priceNumber = parseInt(item.price.replace(/[^0-9]/g, ""));
                    const itemTotal = priceNumber * item.quantity;
                    return (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-gray-600">{item.title} x{item.quantity}</span>
                        <span className="text-gray-900">{formatPrice(itemTotal)}</span>
                      </div>
                    );
                  })}
                  <div className="border-t border-gray-200 pt-3 flex justify-between">
                    <span className="text-gray-900">Total</span>
                    <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleContinueToPayment}
                  disabled={!formData.name || !formData.email || !formData.phone}
                  className={`w-full py-3 rounded-full transition-all ${
                    formData.name && formData.email && formData.phone
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:shadow-lg'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Lanjut ke Pembayaran
                </button>
              </div>
            )}

            {/* Step 2: Payment Method */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <button
                    onClick={() => setPaymentMethod("transfer")}
                    className={`w-full p-4 border-2 rounded-xl flex items-center gap-3 transition-all ${
                      paymentMethod === "transfer"
                        ? 'border-pink-500 bg-pink-50'
                        : 'border-gray-200 hover:border-pink-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === "transfer" ? 'border-pink-500' : 'border-gray-300'
                    }`}>
                      {paymentMethod === "transfer" && (
                        <div className="w-3 h-3 bg-pink-500 rounded-full" />
                      )}
                    </div>
                    <Building2 className="w-5 h-5 text-pink-500" />
                    <div className="text-left flex-1">
                      <div className="text-sm">Transfer Bank</div>
                      <div className="text-xs text-gray-500">BCA, Mandiri, BNI</div>
                    </div>
                  </button>

                  <button
                    onClick={() => setPaymentMethod("ewallet")}
                    className={`w-full p-4 border-2 rounded-xl flex items-center gap-3 transition-all ${
                      paymentMethod === "ewallet"
                        ? 'border-pink-500 bg-pink-50'
                        : 'border-gray-200 hover:border-pink-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === "ewallet" ? 'border-pink-500' : 'border-gray-300'
                    }`}>
                      {paymentMethod === "ewallet" && (
                        <div className="w-3 h-3 bg-pink-500 rounded-full" />
                      )}
                    </div>
                    <Wallet className="w-5 h-5 text-purple-500" />
                    <div className="text-left flex-1">
                      <div className="text-sm">E-Wallet</div>
                      <div className="text-xs text-gray-500">GoPay, OVO, Dana, ShopeePay</div>
                    </div>
                  </button>

                  <button
                    onClick={() => setPaymentMethod("card")}
                    className={`w-full p-4 border-2 rounded-xl flex items-center gap-3 transition-all ${
                      paymentMethod === "card"
                        ? 'border-pink-500 bg-pink-50'
                        : 'border-gray-200 hover:border-pink-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === "card" ? 'border-pink-500' : 'border-gray-300'
                    }`}>
                      {paymentMethod === "card" && (
                        <div className="w-3 h-3 bg-pink-500 rounded-full" />
                      )}
                    </div>
                    <CreditCard className="w-5 h-5 text-blue-500" />
                    <div className="text-left flex-1">
                      <div className="text-sm">Kartu Kredit/Debit</div>
                      <div className="text-xs text-gray-500">Visa, Mastercard</div>
                    </div>
                  </button>
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600">Subtotal</span>
                    <span className="text-sm text-gray-900">{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600">Biaya Admin</span>
                    <span className="text-sm text-gray-900">Rp 0</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2 flex justify-between">
                    <span className="text-gray-900">Total Pembayaran</span>
                    <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 border-2 border-gray-200 rounded-full hover:bg-gray-50 transition-all"
                  >
                    Kembali
                  </button>
                  <button
                    onClick={handlePayment}
                    disabled={!paymentMethod || isProcessing}
                    className={`flex-1 py-3 rounded-full transition-all ${
                      paymentMethod && !isProcessing
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:shadow-lg'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {isProcessing ? 'Memproses...' : 'Bayar Sekarang'}
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Success */}
            {step === 3 && (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-10 h-10 text-pink-500" />
                </div>
                <h3 className="text-gray-900 mb-2">Pembayaran Berhasil!</h3>
                <p className="text-gray-600 mb-6">
                  Terima kasih atas pembelian Anda. Produk digital akan dikirim ke email Anda.
                </p>
                <div className="bg-pink-50 rounded-xl p-4 mb-6">
                  <div className="text-sm text-gray-600 mb-1">Total Pembayaran</div>
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                    {formatPrice(total)}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">via {
                    paymentMethod === "transfer" ? "Transfer Bank" :
                    paymentMethod === "ewallet" ? "E-Wallet" :
                    "Kartu Kredit/Debit"
                  }</div>
                </div>
                <button
                  onClick={handleClose}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-full hover:shadow-lg transition-all"
                >
                  Lihat Pesanan Saya
                </button>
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
