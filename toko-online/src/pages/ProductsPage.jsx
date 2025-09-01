import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { 
  Search, 
  Filter, 
  Star, 
  Heart, 
  ShoppingCart,
  Grid3X3,
  List,
  SlidersHorizontal
} from 'lucide-react'

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products] = useState([
    {
      id: 1,
      name: 'Smartphone Android Terbaru',
      price: 4999000,
      originalPrice: 5999000,
      image: '/api/placeholder/300/300',
      rating: 4.5,
      reviews: 128,
      category: 'Elektronik',
      tags: ['smartphone', 'android', 'teknologi'],
      isNew: true,
      inStock: true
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
      tags: ['jaket', 'hoodie', 'fashion'],
      isNew: false,
      inStock: true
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
      tags: ['programming', 'react', 'javascript'],
      isNew: true,
      inStock: true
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
      tags: ['sepatu', 'sneakers', 'casual'],
      isNew: false,
      inStock: false
    },
    {
      id: 5,
      name: 'Laptop Gaming RGB',
      price: 12999000,
      originalPrice: 14999000,
      image: '/api/placeholder/300/300',
      rating: 4.7,
      reviews: 67,
      category: 'Elektronik',
      tags: ['laptop', 'gaming', 'rgb'],
      isNew: true,
      inStock: true
    },
    {
      id: 6,
      name: 'Tas Ransel Traveling',
      price: 199000,
      originalPrice: null,
      image: '/api/placeholder/300/300',
      rating: 4.4,
      reviews: 156,
      category: 'Aksesoris',
      tags: ['tas', 'ransel', 'travel'],
      isNew: false,
      inStock: true
    }
  ])

  const [filteredProducts, setFilteredProducts] = useState(products)
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all')
  const [sortBy, setSortBy] = useState('name')
  const [priceRange, setPriceRange] = useState([0, 15000000])
  const [showOnlyInStock, setShowOnlyInStock] = useState(false)
  const [viewMode, setViewMode] = useState('grid')

  const categories = ['all', 'Elektronik', 'Pakaian', 'Buku', 'Aksesoris']

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  useEffect(() => {
    let filtered = [...products]

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    // Price range filter
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    )

    // Stock filter
    if (showOnlyInStock) {
      filtered = filtered.filter(product => product.inStock)
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        case 'newest':
          return b.isNew - a.isNew
        default:
          return a.name.localeCompare(b.name)
      }
    })

    setFilteredProducts(filtered)
  }, [searchQuery, selectedCategory, sortBy, priceRange, showOnlyInStock, products])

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
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="secondary">Stok Habis</Badge>
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-end justify-end p-4 opacity-0 group-hover:opacity-100">
          <div className="flex space-x-2">
            <Button size="sm" variant="secondary" className="rounded-full w-9 h-9 p-0">
              <Heart className="h-4 w-4" />
            </Button>
            <Button size="sm" disabled={!product.inStock} className="rounded-full w-9 h-9 p-0">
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
        <Button asChild className="w-full" disabled={!product.inStock}>
          <Link to={`/product/${product.id}`}>
            {product.inStock ? 'Lihat Detail' : 'Stok Habis'}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )

  const FilterSidebar = ({ mobile = false }) => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-3">Kategori</h3>
        <div className="space-y-2">
          {categories.map(category => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox 
                id={`category-${category}`}
                checked={selectedCategory === category}
                onCheckedChange={() => setSelectedCategory(category)}
              />
              <label htmlFor={`category-${category}`} className="text-sm">
                {category === 'all' ? 'Semua Kategori' : category}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Rentang Harga</h3>
        <div className="space-y-4">
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            max={15000000}
            step={100000}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{formatPrice(priceRange[0])}</span>
            <span>{formatPrice(priceRange[1])}</span>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center space-x-2">
          <Checkbox 
            id="in-stock"
            checked={showOnlyInStock}
            onCheckedChange={setShowOnlyInStock}
          />
          <label htmlFor="in-stock" className="text-sm">
            Hanya yang tersedia
          </label>
        </div>
      </div>
    </div>
  )

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Semua Produk</h1>
        <p className="text-muted-foreground">
          Temukan produk yang Anda cari dari koleksi lengkap kami
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-64 shrink-0">
          <Card className="p-6">
            <h2 className="font-semibold mb-4 flex items-center">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Filter
            </h2>
            <FilterSidebar />
          </Card>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Search and Controls */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Cari produk..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Urutkan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Nama A-Z</SelectItem>
                <SelectItem value="price-low">Harga Terendah</SelectItem>
                <SelectItem value="price-high">Harga Tertinggi</SelectItem>
                <SelectItem value="rating">Rating Tertinggi</SelectItem>
                <SelectItem value="newest">Terbaru</SelectItem>
              </SelectContent>
            </Select>
            
            {/* Mobile Filter */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <SheetHeader>
                  <SheetTitle>Filter Produk</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterSidebar mobile />
                </div>
              </SheetContent>
            </Sheet>

            {/* View Mode Toggle */}
            <div className="flex border rounded-lg">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="rounded-r-none"
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="rounded-l-none"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-muted-foreground">
              Menampilkan {filteredProducts.length} dari {products.length} produk
            </p>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'grid-cols-1'
            }`}>
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">Produk tidak ditemukan</h3>
              <p className="text-muted-foreground mb-4">
                Coba ubah kata kunci pencarian atau filter yang Anda gunakan
              </p>
              <Button onClick={() => {
                setSearchQuery('')
                setSelectedCategory('all')
                setPriceRange([0, 15000000])
                setShowOnlyInStock(false)
              }}>
                Reset Filter
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductsPage

