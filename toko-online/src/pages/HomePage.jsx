import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { 
  ShoppingBag, 
  Star, 
  Clock, 
  Truck, 
  Shield, 
  Headphones,
  ArrowRight,
  Heart,
  ShoppingCart
} from 'lucide-react'
import { motion } from 'framer-motion'

const HomePage = () => {
  const [featuredProducts] = useState([
    {
      id: 1,
      name: 'Smartphone Android Terbaru',
      price: 4999000,
      originalPrice: 5999000,
      image: '/api/placeholder/300/300',
      rating: 4.5,
      reviews: 128,
      category: 'Elektronik',
      isNew: true
    },
    {
      id: 2,
      name: 'Jaket Hoodie Premium',
      price: 299000,
      originalPrice: 399000,
      image: '/api/placeholder/300/300',
      rating: 4.8,
      reviews: 89,
      category: 'Pakaian',
      isNew: false
    },
    {
      id: 3,
      name: 'Buku Pemrograman React',
      price: 149000,
      originalPrice: null,
      image: '/api/placeholder/300/300',
      rating: 4.9,
      reviews: 45,
      category: 'Buku',
      isNew: true
    },
    {
      id: 4,
      name: 'Sepatu Sneakers Casual',
      price: 599000,
      originalPrice: 799000,
      image: '/api/placeholder/300/300',
      rating: 4.6,
      reviews: 203,
      category: 'Pakaian',
      isNew: false
    }
  ])

  const [categories] = useState([
    { name: 'Pakaian', icon: '👕', count: 150 },
    { name: 'Elektronik', icon: '📱', count: 89 },
    { name: 'Buku', icon: '📚', count: 234 },
    { name: 'Olahraga', icon: '⚽', count: 67 },
    { name: 'Kecantikan', icon: '💄', count: 123 },
    { name: 'Rumah Tangga', icon: '🏠', count: 98 }
  ])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const ProductCard = ({ product }) => (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.isNew && (
          <Badge className="absolute top-2 left-2 bg-primary">
            Baru
          </Badge>
        )}
        {product.originalPrice && (
          <Badge variant="destructive" className="absolute top-2 right-2">
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </Badge>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-end justify-end p-4 opacity-0 group-hover:opacity-100">
          <div className="flex space-x-2">
            <Button size="sm" variant="secondary" className="rounded-full w-9 h-9 p-0">
              <Heart className="h-4 w-4" />
            </Button>
            <Button size="sm" className="rounded-full w-9 h-9 p-0">
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      <CardContent className="p-4">
        <div className="space-y-2">
          <Badge variant="outline" className="text-xs">
            {product.category}
          </Badge>
          <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-xs text-muted-foreground">({product.reviews})</span>
          </div>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg text-primary">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full">
          <Link to={`/product/${product.id}`}>
            Lihat Detail
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary/10 to-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Selamat Datang di{' '}
                <span className="text-primary">TokoKu</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-md">
                Temukan berbagai produk berkualitas dengan harga terbaik. 
                Belanja mudah, aman, dan terpercaya hanya di TokoKu.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link to="/products">
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Mulai Belanja
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/products?featured=true">
                    Lihat Produk Unggulan
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl p-8 shadow-2xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">1000+</div>
                    <div className="text-sm text-muted-foreground">Produk</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">500+</div>
                    <div className="text-sm text-muted-foreground">Pelanggan</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">4.8</div>
                    <div className="text-sm text-muted-foreground">Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">24/7</div>
                    <div className="text-sm text-muted-foreground">Support</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { icon: Truck, title: 'Pengiriman Cepat', desc: 'Gratis ongkir untuk pembelian di atas Rp 100.000' },
            { icon: Shield, title: 'Pembayaran Aman', desc: 'Transaksi aman dengan enkripsi SSL' },
            { icon: Headphones, title: 'Customer Support', desc: 'Layanan pelanggan 24/7 siap membantu' },
            { icon: Clock, title: 'Jam Operasional', desc: 'Buka setiap hari 08:00 - 20:00 WIB' }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="text-center p-6 hover:shadow-md transition-shadow">
                <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Kategori Produk</h2>
          <p className="text-muted-foreground">Jelajahi berbagai kategori produk pilihan</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="p-6 text-center hover:shadow-md transition-all hover:scale-105 cursor-pointer group">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="font-semibold mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count} produk</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Produk Unggulan</h2>
          <p className="text-muted-foreground">Produk terlaris dan terpopuler minggu ini</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Button size="lg" variant="outline" asChild>
            <Link to="/products">
              Lihat Semua Produk
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto space-y-6"
          >
            <h2 className="text-3xl lg:text-4xl font-bold">
              Bergabunglah dengan Ribuan Pelanggan Puas
            </h2>
            <p className="text-lg opacity-90">
              Dapatkan penawaran eksklusif dan update produk terbaru langsung ke email Anda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Button size="lg" variant="secondary" asChild className="flex-1">
                <Link to="/register">
                  Daftar Sekarang
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="flex-1 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/products">
                  Mulai Belanja
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage

