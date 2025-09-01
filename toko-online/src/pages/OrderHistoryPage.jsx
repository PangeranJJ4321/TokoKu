import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { 
  Search, 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Star,
  Eye,
  Download,
  RefreshCw,
  MessageCircle,
  Calendar,
  MapPin,
  CreditCard,
  ShoppingBag
} from 'lucide-react'
import { motion } from 'framer-motion'

const OrderHistoryPage = () => {
  const [orders] = useState([
    {
      id: 'ORD-2024-001',
      date: '2024-01-15',
      status: 'delivered',
      total: 5746000,
      items: [
        {
          id: 1,
          name: 'Smartphone Android Terbaru',
          price: 4999000,
          quantity: 1,
          image: '/api/placeholder/80/80',
          variant: 'Hitam, 256GB'
        },
        {
          id: 2,
          name: 'Jaket Hoodie Premium',
          price: 299000,
          quantity: 2,
          image: '/api/placeholder/80/80',
          variant: 'Navy, L'
        },
        {
          id: 3,
          name: 'Buku Pemrograman React',
          price: 149000,
          quantity: 1,
          image: '/api/placeholder/80/80',
          variant: 'Edisi Terbaru'
        }
      ],
      shipping: {
        address: 'Jl. Sudirman No. 123, Jakarta Pusat, DKI Jakarta 10110',
        method: 'JNE Regular',
        cost: 0,
        estimatedDays: '2-3 hari'
      },
      payment: {
        method: 'Credit Card',
        status: 'paid',
        paidAt: '2024-01-15T10:30:00Z'
      },
      tracking: {
        number: 'JNE123456789',
        updates: [
          { date: '2024-01-15', status: 'Pesanan dikonfirmasi', time: '10:30' },
          { date: '2024-01-15', status: 'Pesanan sedang diproses', time: '14:00' },
          { date: '2024-01-16', status: 'Pesanan dikirim', time: '09:00' },
          { date: '2024-01-17', status: 'Pesanan tiba di kota tujuan', time: '15:30' },
          { date: '2024-01-18', status: 'Pesanan sedang diantar', time: '08:00' },
          { date: '2024-01-18', status: 'Pesanan telah diterima', time: '16:45' }
        ]
      }
    },
    {
      id: 'ORD-2024-002',
      date: '2024-01-20',
      status: 'shipped',
      total: 799000,
      items: [
        {
          id: 4,
          name: 'Sepatu Sneakers Casual',
          price: 599000,
          quantity: 1,
          image: '/api/placeholder/80/80',
          variant: 'Putih, 42'
        },
        {
          id: 6,
          name: 'Tas Ransel Traveling',
          price: 199000,
          quantity: 1,
          image: '/api/placeholder/80/80',
          variant: 'Hitam'
        }
      ],
      shipping: {
        address: 'Jl. Sudirman No. 123, Jakarta Pusat, DKI Jakarta 10110',
        method: 'JNE Express',
        cost: 15000,
        estimatedDays: '1-2 hari'
      },
      payment: {
        method: 'Bank Transfer',
        status: 'paid',
        paidAt: '2024-01-20T09:15:00Z'
      },
      tracking: {
        number: 'JNE987654321',
        updates: [
          { date: '2024-01-20', status: 'Pesanan dikonfirmasi', time: '09:15' },
          { date: '2024-01-20', status: 'Pesanan sedang diproses', time: '13:30' },
          { date: '2024-01-21', status: 'Pesanan dikirim', time: '10:00' },
          { date: '2024-01-22', status: 'Pesanan tiba di kota tujuan', time: '14:20' }
        ]
      }
    },
    {
      id: 'ORD-2024-003',
      date: '2024-01-25',
      status: 'processing',
      total: 12999000,
      items: [
        {
          id: 5,
          name: 'Laptop Gaming RGB',
          price: 12999000,
          quantity: 1,
          image: '/api/placeholder/80/80',
          variant: 'Intel i7, RTX 4060, 16GB RAM'
        }
      ],
      shipping: {
        address: 'Jl. Sudirman No. 123, Jakarta Pusat, DKI Jakarta 10110',
        method: 'JNE Regular',
        cost: 0,
        estimatedDays: '2-3 hari'
      },
      payment: {
        method: 'Credit Card',
        status: 'paid',
        paidAt: '2024-01-25T11:45:00Z'
      },
      tracking: {
        number: 'JNE456789123',
        updates: [
          { date: '2024-01-25', status: 'Pesanan dikonfirmasi', time: '11:45' },
          { date: '2024-01-25', status: 'Pesanan sedang diproses', time: '15:20' }
        ]
      }
    },
    {
      id: 'ORD-2024-004',
      date: '2024-01-28',
      status: 'cancelled',
      total: 448000,
      items: [
        {
          id: 2,
          name: 'Jaket Hoodie Premium',
          price: 299000,
          quantity: 1,
          image: '/api/placeholder/80/80',
          variant: 'Merah, XL'
        },
        {
          id: 3,
          name: 'Buku Pemrograman React',
          price: 149000,
          quantity: 1,
          image: '/api/placeholder/80/80',
          variant: 'Edisi Terbaru'
        }
      ],
      shipping: {
        address: 'Jl. Sudirman No. 123, Jakarta Pusat, DKI Jakarta 10110',
        method: 'JNE Regular',
        cost: 0,
        estimatedDays: '2-3 hari'
      },
      payment: {
        method: 'E-Wallet',
        status: 'refunded',
        paidAt: '2024-01-28T08:20:00Z'
      },
      tracking: {
        number: null,
        updates: [
          { date: '2024-01-28', status: 'Pesanan dikonfirmasi', time: '08:20' },
          { date: '2024-01-28', status: 'Pesanan dibatalkan oleh pelanggan', time: '10:15' },
          { date: '2024-01-28', status: 'Refund diproses', time: '10:30' }
        ]
      }
    }
  ])

  const [filteredOrders, setFilteredOrders] = useState(orders)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)

  const statusConfig = {
    processing: { 
      label: 'Diproses', 
      color: 'bg-yellow-500', 
      icon: Clock,
      description: 'Pesanan sedang diproses oleh penjual'
    },
    shipped: { 
      label: 'Dikirim', 
      color: 'bg-blue-500', 
      icon: Truck,
      description: 'Pesanan sedang dalam perjalanan'
    },
    delivered: { 
      label: 'Diterima', 
      color: 'bg-green-500', 
      icon: CheckCircle,
      description: 'Pesanan telah diterima'
    },
    cancelled: { 
      label: 'Dibatalkan', 
      color: 'bg-red-500', 
      icon: XCircle,
      description: 'Pesanan telah dibatalkan'
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  useEffect(() => {
    let filtered = [...orders]

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(order => 
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter)
    }

    // Date filter
    if (dateFilter !== 'all') {
      const now = new Date()
      const filterDate = new Date()
      
      switch (dateFilter) {
        case 'week':
          filterDate.setDate(now.getDate() - 7)
          break
        case 'month':
          filterDate.setMonth(now.getMonth() - 1)
          break
        case '3months':
          filterDate.setMonth(now.getMonth() - 3)
          break
        case 'year':
          filterDate.setFullYear(now.getFullYear() - 1)
          break
      }
      
      filtered = filtered.filter(order => new Date(order.date) >= filterDate)
    }

    // Sort by date (newest first)
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date))

    setFilteredOrders(filtered)
  }, [searchQuery, statusFilter, dateFilter, orders])

  const OrderCard = ({ order }) => {
    const status = statusConfig[order.status]
    const StatusIcon = status.icon

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-4">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-lg">{order.id}</CardTitle>
                <p className="text-sm text-muted-foreground flex items-center mt-1">
                  <Calendar className="h-4 w-4 mr-1" />
                  {formatDate(order.date)}
                </p>
              </div>
              <Badge className={`${status.color} text-white`}>
                <StatusIcon className="h-3 w-3 mr-1" />
                {status.label}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Order Items Preview */}
            <div className="space-y-2">
              {order.items.slice(0, 2).map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded-md"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.variant}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{item.quantity}x</p>
                    <p className="text-xs text-muted-foreground">{formatPrice(item.price)}</p>
                  </div>
                </div>
              ))}
              {order.items.length > 2 && (
                <p className="text-sm text-muted-foreground">
                  +{order.items.length - 2} produk lainnya
                </p>
              )}
            </div>

            <Separator />

            {/* Order Summary */}
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Total Pesanan</p>
                <p className="font-bold text-lg text-primary">{formatPrice(order.total)}</p>
              </div>
              <div className="flex space-x-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" onClick={() => setSelectedOrder(order)}>
                      <Eye className="h-4 w-4 mr-1" />
                      Detail
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                    <OrderDetailModal order={selectedOrder} />
                  </DialogContent>
                </Dialog>
                
                {order.status === 'delivered' && (
                  <Button size="sm">
                    <Star className="h-4 w-4 mr-1" />
                    Beri Ulasan
                  </Button>
                )}
                
                {order.status === 'shipped' && (
                  <Button size="sm" variant="outline">
                    <Truck className="h-4 w-4 mr-1" />
                    Lacak
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  const OrderDetailModal = ({ order }) => {
    if (!order) return null

    const status = statusConfig[order.status]
    const StatusIcon = status.icon

    return (
      <div className="space-y-6">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Detail Pesanan {order.id}</span>
            <Badge className={`${status.color} text-white`}>
              <StatusIcon className="h-3 w-3 mr-1" />
              {status.label}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="items" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="items">Produk</TabsTrigger>
            <TabsTrigger value="shipping">Pengiriman</TabsTrigger>
            <TabsTrigger value="payment">Pembayaran</TabsTrigger>
            <TabsTrigger value="tracking">Pelacakan</TabsTrigger>
          </TabsList>

          <TabsContent value="items" className="space-y-4">
            <div className="space-y-4">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 border rounded-lg">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">{item.variant}</p>
                    <p className="text-sm">Jumlah: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatPrice(item.price)}</p>
                    <p className="text-sm text-muted-foreground">per item</p>
                  </div>
                </div>
              ))}
              <Separator />
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">{formatPrice(order.total)}</span>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="shipping" className="space-y-4">
            <Card className="p-4">
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium">Alamat Pengiriman</p>
                    <p className="text-sm text-muted-foreground">{order.shipping.address}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Truck className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Metode Pengiriman</p>
                    <p className="text-sm text-muted-foreground">
                      {order.shipping.method} - {order.shipping.estimatedDays}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Package className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Biaya Pengiriman</p>
                    <p className="text-sm text-muted-foreground">
                      {order.shipping.cost === 0 ? 'GRATIS' : formatPrice(order.shipping.cost)}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="payment" className="space-y-4">
            <Card className="p-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Metode Pembayaran</p>
                    <p className="text-sm text-muted-foreground">{order.payment.method}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="font-medium">Status Pembayaran</p>
                    <p className="text-sm text-green-600 capitalize">{order.payment.status}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Tanggal Pembayaran</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(order.payment.paidAt).toLocaleDateString('id-ID', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="tracking" className="space-y-4">
            {order.tracking.number && (
              <Card className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-medium">Nomor Resi</p>
                    <p className="text-sm text-muted-foreground">{order.tracking.number}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <RefreshCw className="h-4 w-4 mr-1" />
                    Refresh
                  </Button>
                </div>
              </Card>
            )}
            
            <div className="space-y-4">
              {order.tracking.updates.map((update, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full ${
                      index === 0 ? 'bg-primary' : 'bg-muted-foreground'
                    }`} />
                    {index < order.tracking.updates.length - 1 && (
                      <div className="w-px h-8 bg-muted-foreground/30 mt-2" />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="font-medium">{update.status}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(update.date)} - {update.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    )
  }

  const getOrderStats = () => {
    const stats = {
      total: orders.length,
      delivered: orders.filter(o => o.status === 'delivered').length,
      shipped: orders.filter(o => o.status === 'shipped').length,
      processing: orders.filter(o => o.status === 'processing').length,
      cancelled: orders.filter(o => o.status === 'cancelled').length,
      totalSpent: orders.filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0)
    }
    return stats
  }

  const stats = getOrderStats()

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Histori Pesanan</h1>
        <p className="text-muted-foreground">
          Kelola dan lacak semua pesanan Anda
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
        <Card className="p-4 text-center">
          <ShoppingBag className="h-6 w-6 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold">{stats.total}</p>
          <p className="text-xs text-muted-foreground">Total Pesanan</p>
        </Card>
        <Card className="p-4 text-center">
          <CheckCircle className="h-6 w-6 text-green-500 mx-auto mb-2" />
          <p className="text-2xl font-bold">{stats.delivered}</p>
          <p className="text-xs text-muted-foreground">Diterima</p>
        </Card>
        <Card className="p-4 text-center">
          <Truck className="h-6 w-6 text-blue-500 mx-auto mb-2" />
          <p className="text-2xl font-bold">{stats.shipped}</p>
          <p className="text-xs text-muted-foreground">Dikirim</p>
        </Card>
        <Card className="p-4 text-center">
          <Clock className="h-6 w-6 text-yellow-500 mx-auto mb-2" />
          <p className="text-2xl font-bold">{stats.processing}</p>
          <p className="text-xs text-muted-foreground">Diproses</p>
        </Card>
        <Card className="p-4 text-center">
          <XCircle className="h-6 w-6 text-red-500 mx-auto mb-2" />
          <p className="text-2xl font-bold">{stats.cancelled}</p>
          <p className="text-xs text-muted-foreground">Dibatalkan</p>
        </Card>
        <Card className="p-4 text-center">
          <CreditCard className="h-6 w-6 text-purple-500 mx-auto mb-2" />
          <p className="text-lg font-bold">{formatPrice(stats.totalSpent)}</p>
          <p className="text-xs text-muted-foreground">Total Belanja</p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Cari berdasarkan ID pesanan atau nama produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full lg:w-48">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="processing">Diproses</SelectItem>
              <SelectItem value="shipped">Dikirim</SelectItem>
              <SelectItem value="delivered">Diterima</SelectItem>
              <SelectItem value="cancelled">Dibatalkan</SelectItem>
            </SelectContent>
          </Select>
          <Select value={dateFilter} onValueChange={setDateFilter}>
            <SelectTrigger className="w-full lg:w-48">
              <SelectValue placeholder="Periode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Waktu</SelectItem>
              <SelectItem value="week">7 Hari Terakhir</SelectItem>
              <SelectItem value="month">30 Hari Terakhir</SelectItem>
              <SelectItem value="3months">3 Bulan Terakhir</SelectItem>
              <SelectItem value="year">1 Tahun Terakhir</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length > 0 ? (
          filteredOrders.map(order => (
            <OrderCard key={order.id} order={order} />
          ))
        ) : (
          <Card className="p-12 text-center">
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Tidak ada pesanan ditemukan</h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery || statusFilter !== 'all' || dateFilter !== 'all' 
                ? 'Coba ubah filter pencarian Anda'
                : 'Anda belum memiliki pesanan. Mulai berbelanja sekarang!'
              }
            </p>
            <Button asChild>
              <Link to="/products">
                <ShoppingBag className="mr-2 h-4 w-4" />
                Mulai Belanja
              </Link>
            </Button>
          </Card>
        )}
      </div>
    </div>
  )
}

export default OrderHistoryPage

