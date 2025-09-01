import { Link } from 'react-router-dom'
import { Store, MessageCircle, Clock, MapPin, Phone, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Store Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Store className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">TokoKu</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Toko online terpercaya dengan berbagai produk berkualitas untuk kebutuhan sehari-hari Anda.
            </p>
            <Button variant="outline" size="sm" className="w-fit">
              <MessageCircle className="mr-2 h-4 w-4" />
              Chat WhatsApp
            </Button>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Tautan Cepat</h3>
            <div className="flex flex-col space-y-2 text-sm">
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Beranda
              </Link>
              <Link to="/products" className="text-muted-foreground hover:text-foreground transition-colors">
                Semua Produk
              </Link>
              <Link to="/products?category=pakaian" className="text-muted-foreground hover:text-foreground transition-colors">
                Pakaian
              </Link>
              <Link to="/products?category=elektronik" className="text-muted-foreground hover:text-foreground transition-colors">
                Elektronik
              </Link>
              <Link to="/products?category=buku" className="text-muted-foreground hover:text-foreground transition-colors">
                Buku
              </Link>
            </div>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="font-semibold">Layanan Pelanggan</h3>
            <div className="flex flex-col space-y-2 text-sm">
              <Link to="/help" className="text-muted-foreground hover:text-foreground transition-colors">
                Bantuan
              </Link>
              <Link to="/shipping" className="text-muted-foreground hover:text-foreground transition-colors">
                Pengiriman
              </Link>
              <Link to="/returns" className="text-muted-foreground hover:text-foreground transition-colors">
                Pengembalian
              </Link>
              <Link to="/faq" className="text-muted-foreground hover:text-foreground transition-colors">
                FAQ
              </Link>
            </div>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-4">
            <h3 className="font-semibold">Kontak & Jam Operasional</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Senin - Sabtu: 08:00 - 20:00</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Jakarta, Indonesia</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+62 812 3456 7890</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>info@tokoku.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 TokoKu. Semua hak dilindungi undang-undang.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

