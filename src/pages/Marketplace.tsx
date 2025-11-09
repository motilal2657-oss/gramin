import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingBag, Heart, Star } from 'lucide-react';
import potteryImage from '@/assets/pottery-crafts.jpg';
import textilesImage from '@/assets/textiles-showcase.jpg';

const Marketplace = () => {
  const products = [
    {
      id: 1,
      name: 'Handcrafted Terracotta Vase',
      artisan: 'Ramesh Kumar',
      price: '₹1,200',
      originalPrice: '₹1,500',
      category: 'Pottery',
      rating: 4.8,
      reviews: 24,
      image: potteryImage,
      badges: ['Fair Trade', 'Handmade'],
      inStock: true,
    },
    {
      id: 2,
      name: 'Traditional Block Print Saree',
      artisan: 'Meena Kumari',
      price: '₹3,500',
      originalPrice: '₹4,200',
      category: 'Textiles',
      rating: 4.9,
      reviews: 42,
      image: textilesImage,
      badges: ['Sustainable', 'Natural Dyes'],
      inStock: true,
    },
    {
      id: 3,
      name: 'Handwoven Cotton Fabric',
      artisan: 'Lakshmi Devi',
      price: '₹850',
      category: 'Textiles',
      rating: 4.7,
      reviews: 18,
      image: textilesImage,
      badges: ['Eco-Friendly', 'Handloom'],
      inStock: true,
    },
    {
      id: 4,
      name: 'Ceramic Bowl Set (6 pieces)',
      artisan: 'Ramesh Kumar',
      price: '₹900',
      category: 'Pottery',
      rating: 4.6,
      reviews: 31,
      image: potteryImage,
      badges: ['Handmade', 'Gift Set'],
      inStock: true,
    },
    {
      id: 5,
      name: 'Madhubani Painting',
      artisan: 'Kamala Sharma',
      price: '₹2,800',
      originalPrice: '₹3,500',
      category: 'Art',
      rating: 5.0,
      reviews: 15,
      image: textilesImage,
      badges: ['Wall Art', 'Natural Pigments'],
      inStock: false,
    },
    {
      id: 6,
      name: 'Kolhapuri Leather Chappals',
      artisan: 'Vijay Singh',
      price: '₹1,600',
      category: 'Footwear',
      rating: 4.8,
      reviews: 56,
      image: potteryImage,
      badges: ['Handcrafted', 'Durable'],
      inStock: true,
    },
    {
      id: 7,
      name: 'Bamboo Storage Basket',
      artisan: 'Suresh Patel',
      price: '₹450',
      category: 'Home Decor',
      rating: 4.5,
      reviews: 22,
      image: potteryImage,
      badges: ['Eco-Friendly', 'Sustainable'],
      inStock: true,
    },
    {
      id: 8,
      name: 'Block Print Cushion Covers (Set of 4)',
      artisan: 'Meena Kumari',
      price: '₹1,200',
      category: 'Textiles',
      rating: 4.7,
      reviews: 38,
      image: textilesImage,
      badges: ['Home Decor', 'Natural Dyes'],
      inStock: true,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12 animate-slide-up">
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4 bg-gradient-warm bg-clip-text text-transparent">
              Marketplace
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Discover authentic handmade treasures crafted with passion and skill. 
              Every purchase directly supports artisans and their families.
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card 
                key={product.id} 
                className="overflow-hidden hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 animate-fade-in group"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-2 right-2 flex flex-col gap-2">
                    {product.badges.map((badge, index) => (
                      <Badge key={index} className="bg-secondary text-secondary-foreground text-xs">
                        {badge}
                      </Badge>
                    ))}
                  </div>
                  <button 
                    className="absolute top-2 left-2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white"
                    aria-label="Add to wishlist"
                  >
                    <Heart size={16} className="text-primary" />
                  </button>
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Badge variant="destructive" className="text-sm">Out of Stock</Badge>
                    </div>
                  )}
                </div>

                {/* Content */}
                <CardHeader className="pb-3">
                  <CardDescription className="text-xs uppercase tracking-wide">
                    {product.category}
                  </CardDescription>
                  <CardTitle className="text-lg font-serif line-clamp-2">{product.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">by {product.artisan}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-4 h-4 fill-secondary text-secondary" />
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-xs text-muted-foreground">({product.reviews})</span>
                  </div>
                </CardHeader>

                <CardContent className="pb-3">
                  <div className="flex items-baseline gap-2">
                    <p className="text-2xl font-bold text-primary">{product.price}</p>
                    {product.originalPrice && (
                      <p className="text-sm text-muted-foreground line-through">{product.originalPrice}</p>
                    )}
                  </div>
                </CardContent>

                <CardFooter>
                  <Button 
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                    disabled={!product.inStock}
                  >
                    <ShoppingBag size={18} className="mr-2" />
                    {product.inStock ? 'View Details' : 'Notify Me'}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Marketplace;
