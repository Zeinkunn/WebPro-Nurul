import { getProducts, deleteProduct, addProduct, logout, getUsers, deleteUser } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Package, Users, Plus, Trash2, LogOut, ArrowLeft, Search, Archive } from "lucide-react";

export default async function AdminPage() {
    // Check Auth
    const cookieStore = await cookies();
    const session = cookieStore.get('session')?.value;
    if (!session) redirect('/login');

    const user = JSON.parse(session);
    if (user.role !== 'admin') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center p-8 bg-white rounded-2xl shadow-lg border border-red-100 max-w-md w-full">
                    <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <LogOut className="w-8 h-8 text-red-500" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Akses Ditolak</h1>
                    <p className="text-gray-500 mb-6">Halaman ini khusus untuk administrator.</p>
                    <Link href="/">
                        <Button className="w-full bg-gray-900 text-white hover:bg-gray-800">Kembali ke Beranda</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const products = await getProducts();
    const users = await getUsers();

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div>
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                            Admin Dashboard
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">Kelola produk dan pengguna.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link href="/">
                            <Button variant="outline" className="gap-2 rounded-full">
                                <ArrowLeft className="w-4 h-4" />
                                Lihat Web
                            </Button>
                        </Link>
                        <form action={logout}>
                            <Button variant="destructive" className="gap-2 rounded-full">
                                <LogOut className="w-4 h-4" />
                                Keluar
                            </Button>
                        </form>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card className="bg-gradient-to-br from-pink-500 to-pink-600 border-none text-white overflow-hidden relative">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium opacity-90">Total Produk</CardTitle>
                            <Package className="h-4 w-4 opacity-75" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{products.length}</div>
                            <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
                                <Package className="w-32 h-32" />
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-purple-500 to-purple-600 border-none text-white overflow-hidden relative">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium opacity-90">Total User</CardTitle>
                            <Users className="h-4 w-4 opacity-75" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{users.length}</div>
                            <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
                                <Users className="w-32 h-32" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content */}
                <Tabs defaultValue="products" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 max-w-[400px] mb-8 p-1 bg-white border border-gray-100 rounded-full">
                        <TabsTrigger value="products" className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white transition-all">
                            <Package className="w-4 h-4 mr-2" />
                            Produk
                        </TabsTrigger>
                        <TabsTrigger value="users" className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white transition-all">
                            <Users className="w-4 h-4 mr-2" />
                            Pengguna
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="products" className="space-y-6 animate-in fade-in-50 duration-500">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Add Product Form */}
                            <Card className="lg:col-span-1 border-gray-100 shadow-md h-fit">
                                <CardHeader>
                                    <CardTitle>Tambah Produk</CardTitle>
                                    <CardDescription>Masukkan detail produk baru.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <form action={addProduct} className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="title">Nama Produk</Label>
                                            <Input id="title" name="title" placeholder="Cth: Baju Koko" required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="category">Kategori</Label>
                                            <Input id="category" name="category" placeholder="Cth: Pakaian Pria" required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="price">Harga (Rp)</Label>
                                            <Input id="price" name="price" placeholder="Cth: Rp 150.000" required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="image">URL Gambar</Label>
                                            <Input id="image" name="image" placeholder="https://..." required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="description">Deskripsi</Label>
                                            <textarea
                                                id="description"
                                                name="description"
                                                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 min-h-[100px]"
                                                placeholder="Deskripsi lengkap produk..."
                                                required
                                            />
                                        </div>
                                        <Button type="submit" className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 transition-opacity">
                                            <Plus className="w-4 h-4 mr-2" />
                                            Simpan Produk
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>

                            {/* Product List */}
                            <Card className="lg:col-span-2 border-gray-100 shadow-md">
                                <CardHeader>
                                    <CardTitle>Daftar Produk</CardTitle>
                                    <CardDescription>Total {products.length} produk tersedia.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {products.map((product: any) => (
                                            <div key={product.id} className="group flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:bg-gray-50 hover:border-pink-200 transition-all">
                                                <div className="h-16 w-16 relative flex-shrink-0 overflow-hidden rounded-lg">
                                                    <img
                                                        src={product.image}
                                                        alt={product.title}
                                                        className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="font-semibold text-gray-900 truncate">{product.title}</h3>
                                                    <p className="text-sm text-gray-500 flex items-center gap-2">
                                                        <span className="inline-block px-2 py-0.5 rounded-full bg-gray-100 text-xs font-medium">
                                                            {product.category}
                                                        </span>
                                                        <span>•</span>
                                                        <span className="text-pink-600 font-medium">{product.price}</span>
                                                    </p>
                                                </div>
                                                <form action={deleteProduct.bind(null, product.id)}>
                                                    <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full">
                                                        <Trash2 className="w-5 h-5" />
                                                    </Button>
                                                </form>
                                            </div>
                                        ))}
                                        {products.length === 0 && (
                                            <div className="text-center py-12 text-gray-400">
                                                <Archive className="w-12 h-12 mx-auto mb-3 opacity-20" />
                                                <p>Belum ada produk.</p>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="users" className="animate-in fade-in-50 duration-500">
                        <Card className="border-gray-100 shadow-md">
                            <CardHeader>
                                <CardTitle>Manajemen User</CardTitle>
                                <CardDescription>Kelola data pengguna terdaftar.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow className="hover:bg-transparent">
                                            <TableHead className="w-[300px]">User info</TableHead>
                                            <TableHead>Role</TableHead>
                                            <TableHead className="text-right">Aksi</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {users.map((u: any) => (
                                            <TableRow key={u.id} className="hover:bg-gray-50">
                                                <TableCell>
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                                            <span className="font-bold text-gray-500">
                                                                {u.name.charAt(0).toUpperCase()}
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <div className="font-medium text-gray-900">{u.name}</div>
                                                            <div className="text-sm text-gray-500">{u.email}</div>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${u.role === 'admin'
                                                        ? 'bg-purple-100 text-purple-800'
                                                        : 'bg-green-100 text-green-800'
                                                        }`}>
                                                        {u.role}
                                                    </span>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    {u.role !== 'admin' && (
                                                        <form action={deleteUser.bind(null, u.id)}>
                                                            <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700 hover:bg-red-50">
                                                                <Trash2 className="w-4 h-4 mr-2" />
                                                                Hapus
                                                            </Button>
                                                        </form>
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
