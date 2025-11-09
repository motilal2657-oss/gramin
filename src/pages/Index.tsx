import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import FeaturedArtisans from '@/components/FeaturedArtisans';
import ProductShowcase from '@/components/ProductShowcase';
import Mission from '@/components/Mission';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Mission />
        <FeaturedArtisans />
        <ProductShowcase />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
