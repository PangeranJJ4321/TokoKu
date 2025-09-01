import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  ArrowLeft, 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  MapPin, 
  Phone, 
  Mail,
  Download,
  MessageCircle,
  Star,
  AlertCircle
} from 'lucide-react'
import { motion } from 'framer-motion'

const OrderDetailPage = () => {
  const { orderId } = useParams()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Simulasi data order
  useEffect(() => {
    const fetchOrder = () => {
      setTimeout(() => {
        const mockOrder = {
          id: orderId,
          orderNumber: `ORD-${orderId}`,
          date: '2024-01-15',
          status: 'delivered',
          total: 1248000,
          shippingCost: 15000,
          discount: 50000,
          subtotal: 1283000,
          paymentMethod: 'Credit Card',
          shippingAddress: {
            name: 'John Doe',
            phone: '+62 812-3456-7890',
            email: 'john.doe@email.com',
            address: 'Jl. Sudirman No. 123, RT 01/RW 02',
            city: 'Jakarta Pusat',
            postalCode: '10220',
            province: 'DKI Jakarta'
          },
          trackingNumber: 'JNE123456789',
          estimatedDelivery: '2024-01-18',
          actualDelivery: '2024-01-17',
          items: [
            {
              id: 1,
              name: 'Smartphone Android Terbaru',
              price: 4999000,
              quantity: 1,
              image: '/api/placeholder/100/100',
              variant: 'Warna: Hitam, Storage: 128GB'
            },
            {
              id: 2,
              name: 'Case Smartphone Premium',
              price: 149000,
              quantity: 2,
              image: '/api/placeholder/100/100',
              variant: 'Warna: Transparan'
            }
          ],
          timeline: [
            {
              status: 'Order Placed',
              date: '2024-01-15 10:30',
              description: 'Pesanan berhasil dibuat',
              completed: true
            },
            {
              status: 'Payment Confirmed',
              date: '2024-01-15 10:45',
              description: 'Pembayaran berhasil dikonfirmasi',
              completed: true
            },
            {
              status: 'Processing',
              date: '2024-01-15 14:20',
              description: 'Pesanan sedang diproses',
              completed: true
            },
            {
              status: 'Shipped',
              date: '2024-01-16 09:15',
              description: 'Pesanan telah dikirim',
              completed: true
            },
            {
              status: 'Delivered',
              date: '2024-01-17 15:30',
              description: 'Pesanan telah sampai',
              completed: true
            }
          ]
        }
        setOrder(mockOrder)
        setIsLoading(false)
      }, 1000)
    }

    fetchOrder()
  }, [orderId])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { label: 'Menunggu Pembayaran', variant: 'secondary' },
      paid: { label: 'Dibayar', variant: 'default' },
      processing: { label: 'Diproses', variant: 'default' },
      shipped: { label: 'Dikirim', variant: 'default' },
      delivered: { label: 'Selesai', variant: 'default' },
      cancelled: { label: 'Dibatalkan', variant: 'destructive' }
    }
    
    const config = statusConfig[status] || statusConfig.pending
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'shipped':
        return <Truck className="h-5 w-5 text-blue-600" />
      case 'processing':
        return <Package className="h-5 w-5 text-orange-600" />
      default:
        return <Clock className="h-5 w-5 text-gray-600" />
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Memuat detail pesanan...</p>
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="h-8 w-8 text-red-600" />
            </div>
            <CardTitle>Pesanan Tidak Ditemukan</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground mb-4">
              Pesanan dengan ID {orderId} tidak ditemukan.
            </p>
            <Button asChild>
              <Link to="/orders">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Kembali ke Riwayat Pesanan
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" asChild>
              <Link to="/orders">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Kembali ke Riwayat Pesanan
              </Link>
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Unduh Invoice
              </Button>
              <Button variant="outline" size="sm">
                <MessageCircle className="mr-2 h-4 w-4" />
                Hubungi Penjual
              </Button>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Detail Pesanan</h1>
              <p className="text-muted-foreground">
                {order.orderNumber} • {new Date(order.date).toLocaleDateString('id-ID')}
              </p>
            </div>
            <div className="text-right">
              {getStatusBadge(order.status)}
              <div className="text-2xl font-bold text-primary mt-1">
                {formatPrice(order.total)}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Status Pesanan
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {order.timeline.map((item, index) => (
                      <div key={index} className="flex items-start gap-4">
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                          item.completed ? 'bg-green-100' : 'bg-gray-100'
                        }`}>
                          {item.completed ? (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          ) : (
                            <Clock className="h-4 w-4 text-gray-400" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className={`font-medium ${item.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                              {item.status}
                            </h4>
                            <span className="text-sm text-muted-foreground">{item.date}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {order.trackingNumber && (
                    <Alert className="mt-4">
                      <Truck className="h-4 w-4" />
                      <AlertDescription>
                        <strong>Nomor Resi:</strong> {order.trackingNumber}
                        <br />
                        <Button variant="link" className="p-0 h-auto text-primary">
                          Lacak Paket
                        </Button>
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Order Items */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Produk yang Dipesan</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {order.items.map((item, index) => (
                      <div key={item.id} className="flex items-start gap-4 p-4 border rounded-lg">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium">{item.name}</h4>
                          {item.variant && (
                            <p className="text-sm text-muted-foreground">{item.variant}</p>
                          )}
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-sm text-muted-foreground">
                              Qty: {item.quantity}
                            </span>
                            <span className="font-medium">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Button size="sm" variant="outline" asChild>
                            <Link to={`/product/${item.id}`}>
                              Lihat Produk
                            </Link>
                          </Button>
                          {order.status === 'delivered' && (
                            <Button size="sm" variant="outline">
                              <Star className="mr-1 h-3 w-3" />
                              Beri Ulasan
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Ringkasan Pesanan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatPrice(order.subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ongkos Kirim</span>
                    <span>{formatPrice(order.shippingCost)}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Diskon</span>
                    <span>-{formatPrice(order.discount)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-primary">{formatPrice(order.total)}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <strong>Metode Pembayaran:</strong> {order.paymentMethod}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Shipping Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Alamat Pengiriman
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="font-medium">{order.shippingAddress.name}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <Phone className="h-3 w-3" />
                      {order.shippingAddress.phone}
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      {order.shippingAddress.email}
                    </p>
                  </div>
                  <Separator />
                  <div className="text-sm">
                    <p>{order.shippingAddress.address}</p>
                    <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                    <p>{order.shippingAddress.province}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Aksi</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {order.status === 'delivered' && (
                    <Button className="w-full">
                      Beli Lagi
                    </Button>
                  )}
                  {order.status === 'shipped' && (
                    <Button className="w-full">
                      Konfirmasi Penerimaan
                    </Button>
                  )}
                  {order.status === 'pending' && (
                    <Button variant="destructive" className="w-full">
                      Batalkan Pesanan
                    </Button>
                  )}
                  <Button variant="outline" className="w-full">
                    Hubungi Customer Service
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderDetailPage

