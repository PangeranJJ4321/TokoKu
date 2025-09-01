import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { 
  Package, 
  ShoppingCart, 
  Users, 
  TrendingUp, 
  Plus, 
  Edit, 
  Trash2, 
  Search,
  Filter,
  Download,
  Eye,
  AlertTriangle
} from 'lucide-react'
import { toast } from 'sonner'

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard')

  // Mock data
  const [stats] = useState({
    totalRevenue: 45750000,
    totalOrders: 156,
    pendingOrders: 12,
    totalProducts: 89,
    totalUsers: 234
  })

  const [salesData] = useState([
    { name: 'Jan', value: 4000000 },
    { name: 'Feb', value: 3000000 },
    { name: 'Mar', value: 5000000 },
    { name: 'Apr', value: 4500000 },
    { name: 'May', value: 6000000 },
    { name: 'Jun', value: 5500000 }
  ])

  const [categoryData] = useState([
    { name: 'Elektronik', value: 35, color: '#8884d8' },
    { name: 'Pakaian', value: 30, color: '#82ca9d' },
    { name: 'Buku', value: 20, color: '#ffc658' },
    { name: 'Aksesoris', value: 15, color: '#ff7300' }
  ])

  const [products] = useState([
    {
      id: 1,
      name: 'Smartphone Android Terbaru',
      category: 'Elektronik',
      price: 4999000,
      originalPrice: 5999000,
      discount: 17,
      stock: 15,
      sold: 45,
      status: 'active',
      tags: ['bestseller', 'android', 'premium'],
      image: '/api/placeholder/60/60'
    },
    {
      id: 2,
      name: 'Jaket Hoodie Premium',
      category: 'Pakaian',
      price: 299000,
      originalPrice: 399000,
      discount: 25,
      stock: 0,
      sold: 23,
      status: 'inactive',
      tags: ['fashion', 'winter'],
      image: '/api/placeholder/60/60'
    },
    {
      id: 3,
      name: 'Buku Pemrograman React',
      category: 'Buku',
      price: 149000,
      originalPrice: null,
      discount: null,
      stock: 30,
      sold: 12,
      status: 'active',
      tags: ['programming', 'education', 'new'],
      image: '/api/placeholder/60/60'
    },
    {
      id: 4,
      name: 'Sepatu Sneakers Casual',
      category: 'Pakaian',
      price: 599000,
      originalPrice: 799000,
      discount: 25,
      stock: 2,
      sold: 18,
      status: 'active',
      tags: ['fashion', 'casual', 'limited'],
      image: '/api/placeholder/60/60'
    },
    {
      id: 5,
      name: 'Laptop Gaming RGB',
      category: 'Elektronik',
      price: 12999000,
      originalPrice: 14999000,
      discount: 13,
      stock: 8,
      sold: 7,
      status: 'active',
      tags: ['gaming', 'rgb', 'performance'],
      image: '/api/placeholder/60/60'
    },
    {
      id: 6,
      name: 'Tas Ransel Traveling',
      category: 'Aksesoris',
      price: 199000,
      originalPrice: null,
      discount: null,
      stock: 1,
      sold: 25,
      status: 'active',
      tags: ['travel', 'outdoor'],
      image: '/api/placeholder/60/60'
    }
  ])

  const [orders] = useState([
    {
      id: 'ORD-2024-001',
      customer: 'Ahmad Rizki',
      date: '2024-01-20',
      status: 'PENDING',
      total: 4999000,
      items: 1
    },
    {
      id: 'ORD-2024-002',
      customer: 'Siti Nurhaliza',
      date: '2024-01-19',
      status: 'DIBAYAR',
      total: 598000,
      items: 2
    },
    {
      id: 'ORD-2024-003',
      customer: 'Budi Santoso',
      date: '2024-01-18',
      status: 'DIKIRIM',
      total: 149000,
      items: 1
    }
  ])

  const [users] = useState([
    {
      id: 1,
      name: 'Ahmad Rizki',
      email: 'ahmad@email.com',
      role: 'USER',
      joinDate: '2023-06-15',
      totalOrders: 12,
      totalSpent: 15750000
    },
    {
      id: 2,
      name: 'Siti Nurhaliza',
      email: 'siti@email.com',
      role: 'USER',
      joinDate: '2023-07-20',
      totalOrders: 8,
      totalSpent: 8500000
    },
    {
      id: 3,
      name: 'Admin User',
      email: 'admin@tokoku.com',
      role: 'ADMIN',
      joinDate: '2023-01-01',
      totalOrders: 0,
      totalSpent: 0
    }
  ])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800'
      case 'DIBAYAR':
        return 'bg-blue-100 text-blue-800'
      case 'DIPROSES':
        return 'bg-purple-100 text-purple-800'
      case 'DIKIRIM':
        return 'bg-orange-100 text-orange-800'
      case 'SELESAI':
        return 'bg-green-100 text-green-800'
      case 'DIBATALKAN':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const updateOrderStatus = (orderId, newStatus) => {
    toast.success(`Status pesanan ${orderId} berhasil diperbarui ke ${newStatus}`)
  }

  const updateUserRole = (userId, newRole) => {
    toast.success(`Role pengguna berhasil diperbarui ke ${newRole}`)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard Admin</h1>
        <p className="text-muted-foreground">
          Kelola toko online Anda dengan mudah
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="products">Produk</TabsTrigger>
          <TabsTrigger value="orders">Pesanan</TabsTrigger>
          <TabsTrigger value="users">Pengguna</TabsTrigger>
          <TabsTrigger value="analytics">Analitik</TabsTrigger>
        </TabsList>

        {/* Dashboard Tab */}
        <TabsContent value="dashboard" className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Pendapatan</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatPrice(stats.totalRevenue)}</div>
                <p className="text-xs text-muted-foreground">+12% dari bulan lalu</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Pesanan</CardTitle>
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalOrders}</div>
                <p className="text-xs text-muted-foreground">{stats.pendingOrders} pending</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Produk</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalProducts}</div>
                <p className="text-xs text-muted-foreground">5 kategori</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Pengguna</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalUsers}</div>
                <p className="text-xs text-muted-foreground">+8% dari bulan lalu</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Penjualan Bulanan</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value) => formatPrice(value)} />
                    <Bar dataKey="value" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Distribusi Kategori</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Products Tab */}
        <TabsContent value="products" className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Manajemen Produk</h2>
              <p className="text-muted-foreground">Kelola produk di toko Anda</p>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Produk
            </Button>
          </div>

          {/* Low Stock Alert */}
          {products.filter(p => p.stock < 3 && p.stock > 0).length > 0 && (
            <Alert className="border-orange-200 bg-orange-50">
              <AlertTriangle className="h-4 w-4 text-orange-600" />
              <AlertTitle className="text-orange-800">Peringatan Stok Rendah</AlertTitle>
              <AlertDescription className="text-orange-700">
                Ada {products.filter(p => p.stock < 3 && p.stock > 0).length} produk dengan stok kurang dari 3 unit.{' '}
                <Button variant="link" className="p-0 h-auto text-orange-700 underline">
                  Lihat detail
                </Button>
              </AlertDescription>
            </Alert>
          )}

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Cari produk..." className="pl-10" />
            </div>
            <Select defaultValue="all">
              <SelectTrigger>
                <SelectValue placeholder="Kategori" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kategori</SelectItem>
                <SelectItem value="Elektronik">Elektronik</SelectItem>
                <SelectItem value="Pakaian">Pakaian</SelectItem>
                <SelectItem value="Buku">Buku</SelectItem>
                <SelectItem value="Aksesoris">Aksesoris</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger>
                <SelectValue placeholder="Status Stok" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="in-stock">Tersedia</SelectItem>
                <SelectItem value="low-stock">Stok Rendah (&lt;3)</SelectItem>
                <SelectItem value="out-of-stock">Habis</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="name">
              <SelectTrigger>
                <SelectValue placeholder="Urutkan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Nama A-Z</SelectItem>
                <SelectItem value="price-low">Harga Terendah</SelectItem>
                <SelectItem value="price-high">Harga Tertinggi</SelectItem>
                <SelectItem value="stock-low">Stok Terendah</SelectItem>
                <SelectItem value="sold-high">Terlaris</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-semibold">Produk</th>
                      <th className="text-left p-4 font-semibold">Kategori</th>
                      <th className="text-left p-4 font-semibold">Harga</th>
                      <th className="text-left p-4 font-semibold">Diskon</th>
                      <th className="text-left p-4 font-semibold">Stok</th>
                      <th className="text-left p-4 font-semibold">Terjual</th>
                      <th className="text-left p-4 font-semibold">Tag</th>
                      <th className="text-left p-4 font-semibold">Status</th>
                      <th className="text-left p-4 font-semibold">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center space-x-3">
                            <img 
                              src={product.image} 
                              alt={product.name}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div>
                              <p className="font-medium">{product.name}</p>
                              <p className="text-sm text-muted-foreground">ID: {product.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge variant="outline">{product.category}</Badge>
                        </td>
                        <td className="p-4">
                          <div className="space-y-1">
                            <p className="font-medium">{formatPrice(product.price)}</p>
                            {product.originalPrice && (
                              <p className="text-sm text-muted-foreground line-through">
                                {formatPrice(product.originalPrice)}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="p-4">
                          {product.discount ? (
                            <Badge variant="destructive" className="text-xs">
                              -{product.discount}%
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            <span className={
                              product.stock === 0 ? 'text-red-600 font-medium' : 
                              product.stock < 3 ? 'text-orange-600 font-medium' : 
                              'text-foreground'
                            }>
                              {product.stock}
                            </span>
                            {product.stock < 3 && product.stock > 0 && (
                              <AlertTriangle className="h-4 w-4 text-orange-500" />
                            )}
                          </div>
                        </td>
                        <td className="p-4 font-medium">{product.sold}</td>
                        <td className="p-4">
                          <div className="flex flex-wrap gap-1">
                            {product.tags?.map((tag, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge 
                            variant={product.status === 'active' ? 'default' : 'destructive'}
                          >
                            {product.status === 'active' ? 'Aktif' : 'Stok Habis'}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Orders Tab */}
        <TabsContent value="orders" className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Manajemen Pesanan</h2>
              <p className="text-muted-foreground">Kelola pesanan pelanggan</p>
            </div>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
          </div>

          <div className="flex space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Cari pesanan..." className="pl-10" />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="DIBAYAR">Dibayar</SelectItem>
                <SelectItem value="DIPROSES">Diproses</SelectItem>
                <SelectItem value="DIKIRIM">Dikirim</SelectItem>
                <SelectItem value="SELESAI">Selesai</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left p-4">ID Pesanan</th>
                      <th className="text-left p-4">Pelanggan</th>
                      <th className="text-left p-4">Tanggal</th>
                      <th className="text-left p-4">Status</th>
                      <th className="text-left p-4">Total</th>
                      <th className="text-left p-4">Items</th>
                      <th className="text-left p-4">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b">
                        <td className="p-4 font-medium">{order.id}</td>
                        <td className="p-4">{order.customer}</td>
                        <td className="p-4">
                          {new Date(order.date).toLocaleDateString('id-ID')}
                        </td>
                        <td className="p-4">
                          <Select 
                            defaultValue={order.status}
                            onValueChange={(value) => updateOrderStatus(order.id, value)}
                          >
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="PENDING">Pending</SelectItem>
                              <SelectItem value="DIBAYAR">Dibayar</SelectItem>
                              <SelectItem value="DIPROSES">Diproses</SelectItem>
                              <SelectItem value="DIKIRIM">Dikirim</SelectItem>
                              <SelectItem value="SELESAI">Selesai</SelectItem>
                              <SelectItem value="DIBATALKAN">Dibatalkan</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="p-4 font-medium">{formatPrice(order.total)}</td>
                        <td className="p-4">{order.items} item</td>
                        <td className="p-4">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold">Manajemen Pengguna</h2>
            <p className="text-muted-foreground">Kelola pengguna dan role mereka</p>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Cari pengguna..." className="pl-10" />
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left p-4">Nama</th>
                      <th className="text-left p-4">Email</th>
                      <th className="text-left p-4">Role</th>
                      <th className="text-left p-4">Bergabung</th>
                      <th className="text-left p-4">Total Pesanan</th>
                      <th className="text-left p-4">Total Belanja</th>
                      <th className="text-left p-4">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b">
                        <td className="p-4 font-medium">{user.name}</td>
                        <td className="p-4">{user.email}</td>
                        <td className="p-4">
                          <Select 
                            defaultValue={user.role}
                            onValueChange={(value) => updateUserRole(user.id, value)}
                          >
                            <SelectTrigger className="w-24">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="USER">User</SelectItem>
                              <SelectItem value="ADMIN">Admin</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="p-4">
                          {new Date(user.joinDate).toLocaleDateString('id-ID')}
                        </td>
                        <td className="p-4">{user.totalOrders}</td>
                        <td className="p-4">{formatPrice(user.totalSpent)}</td>
                        <td className="p-4">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold">Analitik & Laporan</h2>
            <p className="text-muted-foreground">Lihat performa toko Anda secara detail</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Tren Penjualan</CardTitle>
                <CardDescription>Penjualan 6 bulan terakhir</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value) => formatPrice(value)} />
                    <Bar dataKey="value" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Produk Terlaris</CardTitle>
                <CardDescription>Top 3 produk dengan penjualan tertinggi</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {products.slice(0, 3).map((product, index) => (
                  <div key={product.id} className="flex items-center space-x-4">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.sold} terjual</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{formatPrice(product.price * product.sold)}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default AdminDashboard

