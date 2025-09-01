import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { 
  Star, 
  Heart, 
  ShoppingCart, 
  Minus, 
  Plus, 
  Share2, 
  MessageCircle,
  Truck,
  Shield,
  RotateCcw,
  ChevronLeft
} from 'lucide-react'
import { toast } from 'sonner'

const ProductDetailPage = () => {
  const { id } = useParams()
  
  // Mock product data
  const [product] = useState({
    id: 1,
    name: 'Smartphone Android Terbaru',
    price: 4999000,
    originalPrice: 5999000,
    images: [
      '/api/placeholder/600/600',
      '/api/placeholder/600/600',
      '/api/placeholder/600/600',
      '/api/placeholder/600/600'
    ],
    rating: 4.5,
    reviews: 128,
    category: 'Elektronik',
    tags: ['smartphone', 'android', 'teknologi'],
    description: 'Smartphone Android terbaru dengan teknologi canggih dan performa tinggi. Dilengkapi dengan kamera berkualitas tinggi, baterai tahan lama, dan layar yang jernih. Cocok untuk kebutuhan sehari-hari maupun pekerjaan.',
    specifications: {
      'Layar': '6.7 inch AMOLED',
      'Processor': 'Snapdragon 8 Gen 2',
      'RAM': '8GB',
      'Storage': '256GB',
      'Kamera': '108MP + 12MP + 5MP',
      'Baterai': '5000mAh',
      'OS': 'Android 14'
    },
    variants: [
      {
        type: 'Warna',
        options: [
          { name: 'Hitam', price: 0, available: true },
          { name: 'Putih', price: 0, available: true },
          { name: 'Biru', price: 100000, available: true },
          { name: 'Merah', price: 100000, available: false }
        ]
      },
      {
        type: 'Storage',
        options: [
          { name: '128GB', price: -500000, available: true },
          { name: '256GB', price: 0, available: true },
          { name: '512GB', price: 1000000, available: true }
        ]
      }
    ],
    inStock: true,
    stock: 15
  })

  const [reviews] = useState([
    {
      id: 1,
      user: 'Ahmad Rizki',
      rating: 5,
      comment: 'Produk sangat bagus, sesuai dengan deskripsi. Pengiriman cepat dan packaging rapi.',
      date: '2024-01-15',
      avatar: '/api/placeholder/40/40'
    },
    {
      id: 2,
      user: 'Siti Nurhaliza',
      rating: 4,
      comment: 'Kualitas bagus, hanya saja warna sedikit berbeda dari foto. Overall puas.',
      date: '2024-01-10',
      avatar: '/api/placeholder/40/40'
    },
    {
      id: 3,
      user: 'Budi Santoso',
      rating: 5,
      comment: 'Excellent! Performa sangat memuaskan, battery life juga bagus.',
      date: '2024-01-05',
      avatar: '/api/placeholder/40/40'
    }
  ])

  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedVariants, setSelectedVariants] = useState({})
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const calculateTotalPrice = () => {
    let total = product.price
    Object.values(selectedVariants).forEach(variant => {
      if (variant) {
        total += variant.price
      }
    })
    return total * quantity
  }

  const handleVariantSelect = (variantType, option) => {
    setSelectedVariants(prev => ({
      ...prev,
      [variantType]: option
    }))
  }

  const handleAddToCart = () => {
    // Check if all required variants are selected
    const requiredVariants = product.variants.filter(v => v.options.length > 1)
    const missingVariants = requiredVariants.filter(v => !selectedVariants[v.type])
    
    if (missingVariants.length > 0) {
      toast.error(`Pilih ${missingVariants[0].type} terlebih dahulu`)
      return
    }

    toast.success('Produk berhasil ditambahkan ke keranjang!')
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
      />
    ))
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-foreground">Beranda</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-foreground">Produk</Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      {/* Back Button */}
      <Button variant="ghost" asChild className="mb-6">
        <Link to="/products">
          <ChevronLeft className="mr-2 h-4 w-4" />
          Kembali ke Produk
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-lg border">
            <img 
              src={product.images[selectedImage]} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square overflow-hidden rounded-lg border-2 ${
                  selectedImage === index ? 'border-primary' : 'border-transparent'
                }`}
              >
                <img 
                  src={image} 
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <Badge variant="outline" className="mb-2">
              {product.category}
            </Badge>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                {renderStars(product.rating)}
                <span className="font-medium">{product.rating}</span>
              </div>
              <span className="text-muted-foreground">({product.reviews} ulasan)</span>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">{product.stock} tersisa</span>
            </div>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold text-primary">
                {formatPrice(calculateTotalPrice())}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(product.originalPrice * quantity)}
                </span>
              )}
            </div>
            {product.originalPrice && (
              <Badge variant="destructive">
                Hemat {formatPrice((product.originalPrice - product.price) * quantity)}
              </Badge>
            )}
          </div>

          {/* Variants */}
          {product.variants.map((variant) => (
            <div key={variant.type} className="space-y-3">
              <h3 className="font-semibold">{variant.type}</h3>
              <div className="flex flex-wrap gap-2">
                {variant.options.map((option) => (
                  <Button
                    key={option.name}
                    variant={selectedVariants[variant.type]?.name === option.name ? 'default' : 'outline'}
                    size="sm"
                    disabled={!option.available}
                    onClick={() => handleVariantSelect(variant.type, option)}
                    className="relative"
                  >
                    {option.name}
                    {option.price !== 0 && (
                      <span className="ml-1 text-xs">
                        ({option.price > 0 ? '+' : ''}{formatPrice(option.price)})
                      </span>
                    )}
                    {!option.available && (
                      <span className="absolute inset-0 bg-muted/50 rounded flex items-center justify-center text-xs">
                        Habis
                      </span>
                    )}
                  </Button>
                ))}
              </div>
            </div>
          ))}

          {/* Quantity */}
          <div className="space-y-3">
            <h3 className="font-semibold">Jumlah</h3>
            <div className="flex items-center space-x-3">
              <div className="flex items-center border rounded-lg">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="px-4 py-2 font-medium">{quantity}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <span className="text-sm text-muted-foreground">
                Maksimal {product.stock} item
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              size="lg" 
              className="flex-1"
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Tambah ke Keranjang
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => setIsFavorite(!isFavorite)}
            >
              <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
            <Button variant="outline" size="lg">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t">
            <div className="flex items-center space-x-2 text-sm">
              <Truck className="h-4 w-4 text-primary" />
              <span>Gratis Ongkir</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Shield className="h-4 w-4 text-primary" />
              <span>Garansi Resmi</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <RotateCcw className="h-4 w-4 text-primary" />
              <span>7 Hari Retur</span>
            </div>
          </div>

          {/* WhatsApp Contact */}
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <MessageCircle className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-medium">Ada pertanyaan?</p>
                    <p className="text-sm text-muted-foreground">Chat langsung via WhatsApp</p>
                  </div>
                </div>
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  Chat Sekarang
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Product Details Tabs */}
      <Tabs defaultValue="description" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="description">Deskripsi</TabsTrigger>
          <TabsTrigger value="specifications">Spesifikasi</TabsTrigger>
          <TabsTrigger value="reviews">Ulasan ({product.reviews})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="description" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
              <div className="mt-4">
                <h4 className="font-semibold mb-2">Tags:</h4>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="specifications" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b last:border-b-0">
                    <span className="font-medium">{key}</span>
                    <span className="text-muted-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="mt-6">
          <div className="space-y-6">
            {/* Rating Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Rating & Ulasan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">
                      {product.rating}
                    </div>
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      {renderStars(product.rating)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {product.reviews} ulasan
                    </div>
                  </div>
                  <Separator orientation="vertical" className="h-20" />
                  <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="flex items-center space-x-2">
                        <span className="text-sm w-2">{star}</span>
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <div className="flex-1 bg-muted rounded-full h-2">
                          <div 
                            className="bg-yellow-400 h-2 rounded-full" 
                            style={{ width: `${Math.random() * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground w-8">
                          {Math.floor(Math.random() * 50)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews List */}
            <div className="space-y-4">
              {reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Avatar>
                        <AvatarImage src={review.avatar} />
                        <AvatarFallback>{review.user[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold">{review.user}</h4>
                          <span className="text-sm text-muted-foreground">
                            {new Date(review.date).toLocaleDateString('id-ID')}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          {renderStars(review.rating)}
                        </div>
                        <p className="text-muted-foreground">{review.comment}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default ProductDetailPage

