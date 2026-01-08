import { X, User, Mail, Phone, MapPin, Heart, Package, Settings, LogOut, Edit, Camera, Upload, AlertCircle } from "lucide-react";
import { useState, useRef } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { login, register, logout } from "@/lib/actions";

interface ProfileProps {
  isOpen: boolean;
  onClose: () => void;
  onOrdersClick: () => void;
  favorites: any[];
  onProductClick: (product: any) => void;
  onProfileUpdate?: (data: { isLoggedIn: boolean; profileImage: string; userName: string }) => void;
  user?: {
    name: string;
    email: string;
    role?: string;
  };
  isLoggedIn?: boolean;
}

export function Profile({ isOpen, onClose, onOrdersClick, favorites, onProductClick, onProfileUpdate, user, isLoggedIn: initialIsLoggedIn = false }: ProfileProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(initialIsLoggedIn);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'favorites'>('profile');
  const [profileImage, setProfileImage] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Profile data state ...
  const [profileData, setProfileData] = useState({
    name: user?.name || "User",
    email: user?.email || "",
    phone: "",
    address: ""
  });

  const [editData, setEditData] = useState({ ...profileData });

  if (!isOpen) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result as string;
        setProfileImage(imageUrl);

        // Update parent component
        if (onProfileUpdate) {
          onProfileUpdate({
            isLoggedIn: true,
            profileImage: imageUrl,
            userName: profileData.name
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData();
    formData.append('email', loginData.email);
    formData.append('password', loginData.password);

    try {
      const res = await login(null, formData);
      if (res?.message) {
        setError(res.message);
      } else {
        // Login success
        setIsLoggedIn(true);
        // Force reload to sync server session and cookies
        window.location.reload();
      }
    } catch (err) {
      setError("Terjadi kesalahan saat login");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      setError("Password tidak sama");
      return;
    }

    setIsLoading(true);
    setError("");

    const formData = new FormData();
    formData.append('name', registerData.name);
    formData.append('email', registerData.email);
    formData.append('password', registerData.password);

    try {
      const res = await register(null, formData);
      if (res?.message) {
        setError(res.message);
      } else {
        // Register success, switch to login
        setIsLoginMode(true);
        setError("Registrasi berhasil! Silakan login.");
        setLoginData({ email: registerData.email, password: "" });
      }
    } catch (err) {
      setError("Gagal mendaftar");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveProfile = () => {
    setProfileData({ ...editData });
    setIsEditing(false);

    // Update parent component
    if (onProfileUpdate) {
      onProfileUpdate({
        isLoggedIn: true,
        profileImage: profileImage,
        userName: editData.name
      });
    }
  };

  const handleLogout = async () => {
    await logout();
    // Reset local state
    setIsLoggedIn(false);
    setProfileImage("");
    // Close modal and reload to clear session
    onClose();
    window.location.reload();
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
          className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              {isLoggedIn ? "Profil Saya" : isLoginMode ? "Masuk" : "Daftar"}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="p-6">
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-600 text-sm">
                <AlertCircle className="w-4 h-4" />
                {error}
              </div>
            )}

            {!isLoggedIn ? (
              <>
                {/* Login/Register Form */}
                {isLoginMode ? (
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        value={loginData.email}
                        onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="email@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Password</label>
                      <input
                        type="password"
                        value={loginData.password}
                        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="••••••••"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-full hover:shadow-lg transition-all"
                    >
                      Masuk
                    </button>

                    <div className="text-center">
                      <button
                        type="button"
                        onClick={() => setIsLoginMode(false)}
                        className="text-sm text-pink-500 hover:text-pink-600"
                      >
                        Belum punya akun? Daftar di sini
                      </button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Nama Lengkap</label>
                      <input
                        type="text"
                        value={registerData.name}
                        onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="Nama lengkap Anda"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        value={registerData.email}
                        onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="email@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Password</label>
                      <input
                        type="password"
                        value={registerData.password}
                        onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="••••••••"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Konfirmasi Password</label>
                      <input
                        type="password"
                        value={registerData.confirmPassword}
                        onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="••••••••"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-full hover:shadow-lg transition-all"
                    >
                      Daftar
                    </button>

                    <div className="text-center">
                      <button
                        type="button"
                        onClick={() => setIsLoginMode(true)}
                        className="text-sm text-pink-500 hover:text-pink-600"
                      >
                        Sudah punya akun? Masuk di sini
                      </button>
                    </div>
                  </form>
                )}
              </>
            ) : (
              <>
                {/* Profile View */}
                <div className="mb-6">
                  {/* Profile Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      {profileImage ? (
                        <img
                          src={profileImage}
                          alt={profileData.name}
                          className="w-20 h-20 rounded-full object-cover border-4 border-pink-100"
                        />
                      ) : (
                        <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                          <User className="w-10 h-10 text-white" />
                        </div>
                      )}

                      {/* Upload Button */}
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute -bottom-1 -right-1 w-8 h-8 bg-white border-2 border-pink-500 rounded-full flex items-center justify-center hover:bg-pink-50 transition-colors shadow-lg"
                      >
                        <Camera className="w-4 h-4 text-pink-500" />
                      </button>

                      {/* Hidden File Input */}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </div>

                    <div className="flex-1">
                      <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-1">
                        {profileData.name}
                      </h3>
                      <p className="text-sm text-gray-500">{profileData.email}</p>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="text-xs text-pink-500 hover:text-pink-600 mt-1 flex items-center gap-1"
                      >
                        <Upload className="w-3 h-3" />
                        Ubah Foto Profil
                      </button>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex gap-4 mb-6 border-b border-gray-200">
                    <button
                      onClick={() => setActiveTab('profile')}
                      className={`pb-3 px-1 relative ${activeTab === 'profile'
                        ? 'text-pink-500'
                        : 'text-gray-500 hover:text-gray-700'
                        }`}
                    >
                      Profil
                      {activeTab === 'profile' && (
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-500" />
                      )}
                    </button>
                    <button
                      onClick={() => setActiveTab('favorites')}
                      className={`pb-3 px-1 relative flex items-center gap-2 ${activeTab === 'favorites'
                        ? 'text-pink-500'
                        : 'text-gray-500 hover:text-gray-700'
                        }`}
                    >
                      <Heart className="w-4 h-4" />
                      Favorit ({favorites.length})
                      {activeTab === 'favorites' && (
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-500" />
                      )}
                    </button>
                  </div>

                  {activeTab === 'profile' ? (
                    <>
                      {/* Profile Info */}
                      {!isEditing ? (
                        <div className="space-y-4 mb-6">
                          <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                            <Mail className="w-5 h-5 text-pink-500 mt-0.5" />
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Email</p>
                              <p className="text-sm text-gray-900">{profileData.email}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                            <Phone className="w-5 h-5 text-pink-500 mt-0.5" />
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Telepon</p>
                              <p className="text-sm text-gray-900">{profileData.phone}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                            <MapPin className="w-5 h-5 text-pink-500 mt-0.5" />
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Alamat</p>
                              <p className="text-sm text-gray-900">{profileData.address}</p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4 mb-6">
                          <div>
                            <label className="block text-sm text-gray-700 mb-2">Nama</label>
                            <input
                              type="text"
                              value={editData.name}
                              onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                            />
                          </div>

                          <div>
                            <label className="block text-sm text-gray-700 mb-2">Email</label>
                            <input
                              type="email"
                              value={editData.email}
                              onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                            />
                          </div>

                          <div>
                            <label className="block text-sm text-gray-700 mb-2">Telepon</label>
                            <input
                              type="tel"
                              value={editData.phone}
                              onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                            />
                          </div>

                          <div>
                            <label className="block text-sm text-gray-700 mb-2">Alamat</label>
                            <textarea
                              value={editData.address}
                              onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                              rows={3}
                              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
                            />
                          </div>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="space-y-3">
                        {!isEditing ? (
                          <>
                            <button
                              onClick={() => {
                                setEditData({ ...profileData });
                                setIsEditing(true);
                              }}
                              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-full hover:shadow-lg transition-all"
                            >
                              <Edit className="w-4 h-4" />
                              Edit Profil
                            </button>

                            <button
                              onClick={() => {
                                onOrdersClick();
                                onClose();
                              }}
                              className="w-full flex items-center justify-center gap-2 bg-purple-50 text-purple-600 py-3 rounded-full hover:bg-purple-100 transition-all"
                            >
                              <Package className="w-4 h-4" />
                              Pesanan Saya
                            </button>

                            <button
                              onClick={handleLogout}
                              className="w-full flex items-center justify-center gap-2 bg-gray-50 text-gray-600 py-3 rounded-full hover:bg-gray-100 transition-all"
                            >
                              <LogOut className="w-4 h-4" />
                              Keluar
                            </button>
                          </>
                        ) : (
                          <div className="flex gap-3">
                            <button
                              onClick={() => setIsEditing(false)}
                              className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-full hover:bg-gray-200 transition-all"
                            >
                              Batal
                            </button>
                            <button
                              onClick={handleSaveProfile}
                              className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-full hover:shadow-lg transition-all"
                            >
                              Simpan
                            </button>
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Favorites Tab */}
                      {favorites.length > 0 ? (
                        <div className="space-y-3">
                          {favorites.map((product) => (
                            <button
                              key={product.id}
                              onClick={() => {
                                onProductClick(product);
                                onClose();
                              }}
                              className="w-full flex items-center gap-4 p-3 hover:bg-pink-50 rounded-xl transition-colors group border border-gray-100"
                            >
                              <ImageWithFallback
                                src={product.image}
                                alt={product.title}
                                className="w-20 h-20 rounded-lg object-cover"
                              />
                              <div className="flex-1 text-left">
                                <h4 className="text-sm text-gray-900 mb-1 line-clamp-1 group-hover:text-pink-500 transition-colors">
                                  {product.title}
                                </h4>
                                <p className="text-xs text-gray-500 mb-2">{product.category}</p>
                                <div className="text-sm text-pink-600">{product.price}</div>
                              </div>
                              <Heart className="w-5 h-5 fill-pink-500 text-pink-500" />
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12">
                          <div className="w-20 h-20 bg-pink-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Heart className="w-10 h-10 text-pink-300" />
                          </div>
                          <p className="text-gray-500 mb-2">Belum ada favorit</p>
                          <p className="text-sm text-gray-400">
                            Tandai produk favorit Anda untuk melihatnya di sini
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </>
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