import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-artisan.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(42, 40, 96, 0.85), rgba(42, 40, 96, 0.4)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-32">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Discover Handmade Treasures
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-4">
            from Rural India
          </p>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl">
            Connect with talented artisans preserving centuries-old craftsmanship. 
            Every purchase supports sustainable livelihoods and cultural heritage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/marketplace">
              <Button 
                size="lg" 
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 group"
              >
                Explore Products
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/artisans">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-primary-foreground bg-primary-foreground text-foreground hover:bg-primary-foreground/90"
              >
                Meet the Artisans
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
