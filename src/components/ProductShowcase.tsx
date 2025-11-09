import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import potteryImage from '@/assets/pottery-crafts.jpg';
import textilesImage from '@/assets/textiles-showcase.jpg';

const ProductShowcase = () => {
  const products = [
    {
      id: 1,
      name: 'Handcrafted Terracotta Vase',
      artisan: 'Ramesh Kumar',
      price: '₹1,200',
      category: 'Pottery',
      image: potteryImage,
      badge: 'Fair Trade',
    },
    {
      id: 2,
      name: 'Traditional Block Print Saree',
      artisan: 'Meena Kumari',
      price: '₹3,500',
      category: 'Textiles',
      image: textilesImage,
      badge: 'Sustainable',
    },
    {
      id: 3,
      name: 'Handwoven Cotton Fabric',
      artisan: 'Lakshmi Devi',
      price: '₹850',
      category: 'Textiles',
      image: textilesImage,
      badge: 'Eco-Friendly',
    },
    {
      id: 4,
      name: 'Ceramic Bowl Set',
      artisan: 'Ramesh Kumar',
      price: '₹900',
      category: 'Pottery',
      image: potteryImage,
      badge: 'Handmade',
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Authentic Handmade Crafts
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Each piece tells a unique story of tradition, skill, and cultural heritage
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card 
              key={product.id} 
              className="overflow-hidden hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 animate-fade-in"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <Badge className="absolute top-2 right-2 bg-secondary text-secondary-foreground">
                  {product.badge}
                </Badge>
              </div>
              <CardHeader>
                <CardDescription className="text-xs uppercase tracking-wide">
                  {product.category}
                </CardDescription>
                <CardTitle className="text-lg font-serif">{product.name}</CardTitle>
                <p className="text-sm text-muted-foreground">by {product.artisan}</p>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">{product.price}</p>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                  <ShoppingBag size={18} className="mr-2" />
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/marketplace">
            <Button size="lg" className="bg-gradient-warm text-primary-foreground shadow-warm">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
