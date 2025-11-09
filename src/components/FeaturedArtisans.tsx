import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import artisanImage from '@/assets/artisan-weaving.jpg';

const FeaturedArtisans = () => {
  const artisans = [
    {
      id: 1,
      name: 'Lakshmi Devi',
      craft: 'Traditional Handloom Weaving',
      location: 'Varanasi, Uttar Pradesh',
      story: 'Three generations of weaving expertise, creating intricate patterns that tell stories of our village.',
      image: artisanImage,
    },
    {
      id: 2,
      name: 'Ramesh Kumar',
      craft: 'Terracotta Pottery',
      location: 'Khurja, Rajasthan',
      story: 'Crafting beautiful pottery using ancient techniques passed down through centuries.',
      image: artisanImage,
    },
    {
      id: 3,
      name: 'Meena Kumari',
      craft: 'Block Printing',
      location: 'Jaipur, Rajasthan',
      story: 'Preserving the art of traditional block printing with natural dyes and hand-carved blocks.',
      image: artisanImage,
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 bg-gradient-warm bg-clip-text text-transparent">
            Meet Our Artisans
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Behind every craft is a story of passion, heritage, and dedication
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artisans.map((artisan) => (
            <Card 
              key={artisan.id} 
              className="overflow-hidden hover:shadow-warm transition-shadow duration-300 animate-fade-in"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={artisan.image}
                  alt={artisan.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">{artisan.name}</CardTitle>
                <CardDescription className="text-primary font-medium">
                  {artisan.craft}
                </CardDescription>
                <div className="flex items-center text-sm text-muted-foreground mt-2">
                  <MapPin size={14} className="mr-1" />
                  {artisan.location}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{artisan.story}</p>
                <Button variant="link" className="text-primary p-0 h-auto">
                  Read Full Story <ArrowRight size={16} className="ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/artisans">
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              View All Artisans
              <ArrowRight className="ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArtisans;
