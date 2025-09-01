import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Package, 
  Heart, 
  Star,
  Eye,
  ShoppingCart,
  Calendar,
  TrendingUp,
  Edit
} from 'lucide-react'
import { toast } from 'sonner'

const ProfilePage = () => {
  const [user] = useState({
    id: 1,
    name: 'Ahmad Rizki',
    email: 'ahmad.rizki@email.com',
    phone: '+62 812 3456 7890',
    avatar: '/api/placeholder/100/100',
    joinDate: '2023-06-15',
    totalOrders: 12,
    totalSpent: 15750000,
    favoriteCount: 8
  })

  const [orders] = useState([
    {
      id: 'ORD-2024-001',
      date: '2024-01-20',
      status: 'SELESAI',
      total: 4999000,
      items: [
        {
          id: 1,
          name: 'Smartphone Android Terbaru',
          image: '/api/placeholder/80/80',
          quantity: 1,
          price: 4999000
        }
      ]
    },
    {
      id: 'ORD-2024-002',
      date: '2024-01-18',
      status: 'DIKIRIM',
      total: 598000,
      items: [
        {
          id: 2,
          name: 'Jaket Hoodie Premium',
          image: '/api/placeholder/80/80',
          quantity: 2,
          price: 299000
        }
      ]
    },
    {
      id: 'ORD-2024-003',
      date: '2024-01-15',
      status: 'PENDING',
      total: 149000,
      items: [
        {
          id: 3,
          name: 'Buku Pemrograman React',
          image: '/api/placeholder/80/80',
          quantity: 1,
          price: 149000
        }
      ]
    }
  ])

  const [favorites] = useState([
    {
      id: 1,
      name: 'Laptop Gaming RGB',
      price: 12999000,
      originalPrice: 14999000,
      image: '/api/placeholder/200/200',
      rating: 4.7,
      reviews: 67,
      inStock: true
    },
    {
      id: 2,
      name: 'Tas Ransel Traveling',
      price: 199000,
      originalPrice: null,
      image: '/api/placeholder/200/200',
      rating: 4.4,
      reviews: 156,
      inStock: true
    },
    {
      id: 3,
      name: 'Sepatu Sneakers Casual',
      price: 599000,
      originalPrice: 799000,
      image: '/api/placeholder/200/200',
      rating: 4.6,
      reviews: 203,
      inStock: false
    }
  ])

  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone
  })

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

  const handleSaveProfile = () => {
    // Simulate API call
    toast.success('Profil berhasil diperbarui!')
    setIsEditing(false)
  }

  const handleCancelOrder = (orderId) => {
    toast.success(`Pesanan ${orderId} berhasil dibatalkan`)
  }

  const removeFavorite = (productId) => {
    toast.success('Produk berhasil dihapus dari favorit')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
              <Avatar className="w-24 h-24">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="text-2xl">{user.name[0]}</AvatarFallback>
              </Avatar>
              
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-2xl font-bold mb-2">{user.name}</h1>
                <p className="text-muted-foreground mb-4">
                  Bergabung sejak {new Date(user.joinDate).toLocaleDateString('id-ID', { 
                    year: 'numeric', 
                    month: 'long' 
                  })}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="text-center sm:text-left">
                    <div className="text-2xl font-bold text-primary">{user.totalOrders}</div>
                    <div className="text-sm text-muted-foreground">Total Pesanan</div>
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="text-2xl font-bold text-primary">{formatPrice(user.totalSpent)}</div>
                    <div className="text-sm text-muted-foreground">Total Belanja</div>
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="text-2xl font-bold text-primary">{user.favoriteCount}</div>
                    <div className="text-sm text-muted-foreground">Produk Favorit</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Tabs */}
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">Profil</TabsTrigger>
            <TabsTrigger value="orders">Pesanan</TabsTrigger>
            <TabsTrigger value="favorites">Favorit</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Informasi Profil</CardTitle>
                    <CardDescription>
                      Kelola informasi pribadi Anda
                    </CardDescription>
                  </div>
                  <Button
                    variant={isEditing ? "outline" : "default"}
                    onClick={() => {
                      if (isEditing) {
                        setEditForm({
                          name: user.name,
                          email: user.email,
                          phone: user.phone
                        })
                      }
                      setIsEditing(!isEditing)
                    }}
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    {isEditing ? 'Batal' : 'Edit'}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap</Label>
                    {isEditing ? (
                      <Input
                        id="name"
                        value={editForm.name}
                        onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                      />
                    ) : (
                      <div className="flex items-center space-x-2 p-2 border rounded-lg bg-muted/30">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span>{user.name}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    {isEditing ? (
                      <Input
                        id="email"
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                      />
                    ) : (
                      <div className="flex items-center space-x-2 p-2 border rounded-lg bg-muted/30">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span>{user.email}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Nomor Telepon</Label>
                    {isEditing ? (
                      <Input
                        id="phone"
                        value={editForm.phone}
                        onChange={(e) => setEditForm(prev => ({ ...prev, phone: e.target.value }))}
                      />
                    ) : (
                      <div className="flex items-center space-x-2 p-2 border rounded-lg bg-muted/30">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{user.phone}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Tanggal Bergabung</Label>
                    <div className="flex items-center space-x-2 p-2 border rounded-lg bg-muted/30">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{new Date(user.joinDate).toLocaleDateString('id-ID')}</span>
                    </div>
                  </div>
                </div>

                {isEditing && (
                  <div className="flex space-x-2 pt-4">
                    <Button onClick={handleSaveProfile}>
                      Simpan Perubahan
                    </Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Batal
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Riwayat Pesanan</CardTitle>
                <CardDescription>
                  Lihat semua pesanan yang pernah Anda buat
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orders.map((order) => (
                    <Card key={order.id} className="border-l-4 border-l-primary">
                      <CardContent className="p-4">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                          <div>
                            <h3 className="font-semibold">{order.id}</h3>
                            <p className="text-sm text-muted-foreground">
                              {new Date(order.date).toLocaleDateString('id-ID')}
                            </p>
                          </div>
                          <div className="flex items-center space-x-3 mt-2 sm:mt-0">
                            <Badge className={getStatusColor(order.status)}>
                              {order.status}
                            </Badge>
                            <span className="font-bold text-primary">
                              {formatPrice(order.total)}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {order.items.map((item) => (
                            <div key={item.id} className="flex items-center space-x-3">
                              <img 
                                src={item.image} 
                                alt={item.name}
                                className="w-12 h-12 rounded-lg object-cover"
                              />
                              <div className="flex-1">
                                <p className="font-medium text-sm">{item.name}</p>
                                <p className="text-xs text-muted-foreground">
                                  {item.quantity}x {formatPrice(item.price)}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex space-x-2 mt-4 pt-4 border-t">
                          <Button size="sm" variant="outline" asChild>
                            <Link to={`/order/${order.id}`}>
                              <Eye className="mr-2 h-4 w-4" />
                              Detail
                            </Link>
                          </Button>
                          {order.status === 'PENDING' && (
                            <Button 
                              size="sm" 
                              variant="destructive"
                              onClick={() => handleCancelOrder(order.id)}
                            >
                              Batalkan
                            </Button>
                          )}
                          {order.status === 'SELESAI' && (
                            <Button size="sm" variant="outline">
                              Beli Lagi
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Favorites Tab */}
          <TabsContent value="favorites">
            <Card>
              <CardHeader>
                <CardTitle>Produk Favorit</CardTitle>
                <CardDescription>
                  Produk yang Anda sukai dan ingin beli nanti
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favorites.map((product) => (
                    <Card key={product.id} className="group hover:shadow-lg transition-shadow">
                      <div className="relative overflow-hidden">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {!product.inStock && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <Badge variant="secondary">Stok Habis</Badge>
                          </div>
                        )}
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-sm mb-2 line-clamp-2">
                          {product.name}
                        </h3>
                        <div className="flex items-center space-x-1 mb-2">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{product.rating}</span>
                          <span className="text-xs text-muted-foreground">({product.reviews})</span>
                        </div>
                        <div className="flex items-center space-x-2 mb-4">
                          <span className="font-bold text-primary">
                            {formatPrice(product.price)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              {formatPrice(product.originalPrice)}
                            </span>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" className="flex-1" disabled={!product.inStock} asChild>
                            <Link to={`/product/${product.id}`}>
                              <ShoppingCart className="mr-2 h-4 w-4" />
                              {product.inStock ? 'Beli' : 'Habis'}
                            </Link>
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => removeFavorite(product.id)}
                          >
                            <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default ProfilePage

