import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  Minus, 
  Plus, 
  Trash2, 
  ShoppingBag, 
  ArrowLeft,
  CreditCard,
  Truck
} from 'lucide-react'
import { toast } from 'sonner'

const CartPage = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      productId: 1,
      name: 'Smartphone Android Terbaru',
      price: 4999000,
      originalPrice: 5999000,
      image: '/api/placeholder/150/150',
      quantity: 1,
      variants: {
        'Warna': 'Hitam',
        'Storage': '256GB'
      },
      inStock: true
    },
    {
      id: 2,
      productId: 2,
      name: 'Jaket Hoodie Premium',
      price: 299000,
      originalPrice: 399000,
      image: '/api/placeholder/150/150',
      quantity: 2,
      variants: {
        'Ukuran': 'L',
        'Warna': 'Navy'
      },
      inStock: true
    },
    {
      id: 3,
      productId: 3,
      name: 'Buku Pemrograman React',
      price: 149000,
      originalPrice: null,
      image: '/api/placeholder/150/150',
      quantity: 1,
      variants: {},
      inStock: true
    }
  ])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return
    
    setCartItems(prev => 
      prev.map(item => 
        item.id === itemId 
          ? { ...item, quantity: newQuantity }
          : item
      )
    )
    toast.success('Jumlah item berhasil diperbarui')
  }

  const removeItem = (itemId) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId))
    toast.success('Item berhasil dihapus dari keranjang')
  }

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const calculateSavings = () => {
    return cartItems.reduce((total, item) => {
      if (item.originalPrice) {
        return total + ((item.originalPrice - item.price) * item.quantity)
      }
      return total
    }, 0)
  }

  const subtotal = calculateSubtotal()
  const savings = calculateSavings()
  const shipping = subtotal >= 100000 ? 0 : 15000
  const total = subtotal + shipping

  const handleCheckout = () => {
    // In real app, this would redirect to payment gateway
    toast.success('Mengarahkan ke halaman pembayaran...')
  }

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold">Keranjang Kosong</h2>
          <p className="text-muted-foreground">
            Belum ada produk di keranjang Anda. Mari mulai berbelanja!
          </p>
          <Button size="lg" asChild>
            <Link to="/products">
              <ShoppingBag className="mr-2 h-5 w-5" />
              Mulai Berbelanja
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Keranjang Belanja</h1>
          <p className="text-muted-foreground">
            {cartItems.length} item dalam keranjang
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link to="/products">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Lanjut Belanja
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Product Image */}
                  <div className="w-full sm:w-32 h-32 rounded-lg overflow-hidden bg-muted">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <Link 
                          to={`/product/${item.productId}`}
                          className="font-semibold hover:text-primary transition-colors"
                        >
                          {item.name}
                        </Link>
                        {Object.keys(item.variants).length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {Object.entries(item.variants).map(([key, value]) => (
                              <Badge key={key} variant="outline" className="text-xs">
                                {key}: {value}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Price and Quantity */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-lg text-primary">
                            {formatPrice(item.price)}
                          </span>
                          {item.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              {formatPrice(item.originalPrice)}
                            </span>
                          )}
                        </div>
                        {item.originalPrice && (
                          <Badge variant="destructive" className="text-xs">
                            Hemat {formatPrice((item.originalPrice - item.price) * item.quantity)}
                          </Badge>
                        )}
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center border rounded-lg">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="px-4 py-2 font-medium min-w-[3rem] text-center">
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">
                            {formatPrice(item.price * item.quantity)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Ringkasan Pesanan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal ({cartItems.length} item)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              
              {savings > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Hemat</span>
                  <span>-{formatPrice(savings)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Ongkos Kirim</span>
                <span>
                  {shipping === 0 ? (
                    <span className="text-green-600">GRATIS</span>
                  ) : (
                    formatPrice(shipping)
                  )}
                </span>
              </div>

              {shipping > 0 && (
                <div className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                  <Truck className="inline h-4 w-4 mr-1" />
                  Gratis ongkir untuk pembelian di atas {formatPrice(100000)}
                </div>
              )}

              <Separator />

              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">{formatPrice(total)}</span>
              </div>

              <Button 
                size="lg" 
                className="w-full"
                onClick={handleCheckout}
              >
                <CreditCard className="mr-2 h-5 w-5" />
                Checkout
              </Button>

              <div className="text-xs text-muted-foreground text-center">
                Pembayaran aman dengan Midtrans
              </div>
            </CardContent>
          </Card>

          {/* Shipping Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Informasi Pengiriman</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Truck className="h-4 w-4 text-primary" />
                <span>Estimasi 1-3 hari kerja</span>
              </div>
              <div className="text-muted-foreground">
                Pengiriman akan dilakukan pada hari kerja (Senin-Sabtu) pukul 08:00-17:00 WIB
              </div>
            </CardContent>
          </Card>

          {/* Promo Code */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Kode Promo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Masukkan kode promo"
                  className="flex-1 px-3 py-2 border rounded-lg text-sm"
                />
                <Button variant="outline" size="sm">
                  Gunakan
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default CartPage

