import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Award } from 'lucide-react';
import artisanImage from '@/assets/artisan-weaving.jpg';

const Artisans = () => {
  const artisans = [
    {
      id: 1,
      name: 'Lakshmi Devi',
      craft: 'Traditional Handloom Weaving',
      location: 'Varanasi, Uttar Pradesh',
      experience: '25+ years',
      story: 'Lakshmi learned weaving from her grandmother at age 10. She specializes in creating intricate Banarasi silk patterns that have been passed down through three generations. Her work has been featured in national exhibitions and supports her family of five.',
      specialties: ['Banarasi Silk', 'Cotton Weaving', 'Traditional Patterns'],
      image: artisanImage,
    },
    {
      id: 2,
      name: 'Ramesh Kumar',
      craft: 'Terracotta Pottery',
      location: 'Khurja, Rajasthan',
      experience: '30+ years',
      story: 'Ramesh comes from a family of potters dating back five generations. He uses traditional techniques to create both functional and decorative pieces, employing natural clay from local sources and firing methods passed down through centuries.',
      specialties: ['Traditional Pottery', 'Decorative Items', 'Natural Clay Work'],
      image: artisanImage,
    },
    {
      id: 3,
      name: 'Meena Kumari',
      craft: 'Block Printing',
      location: 'Jaipur, Rajasthan',
      experience: '20+ years',
      story: 'Meena is a master block printer who creates stunning textiles using hand-carved wooden blocks and natural dyes. She learned this art from her father and has expanded it by incorporating contemporary designs while maintaining traditional techniques.',
      specialties: ['Block Printing', 'Natural Dyes', 'Textile Design'],
      image: artisanImage,
    },
    {
      id: 4,
      name: 'Suresh Patel',
      craft: 'Bamboo Craft',
      location: 'Tripura',
      experience: '15+ years',
      story: 'Suresh creates beautiful and functional items from bamboo, a sustainable resource abundant in his region. His work ranges from traditional baskets to contemporary furniture, showcasing the versatility of this eco-friendly material.',
      specialties: ['Bamboo Weaving', 'Furniture', 'Traditional Baskets'],
      image: artisanImage,
    },
    {
      id: 5,
      name: 'Kamala Sharma',
      craft: 'Madhubani Painting',
      location: 'Madhubani, Bihar',
      experience: '18+ years',
      story: 'Kamala is a skilled Madhubani artist whose vibrant paintings depict mythological stories and nature scenes. This ancient art form uses natural pigments and is traditionally done by women in her village.',
      specialties: ['Madhubani Art', 'Natural Pigments', 'Wall Art'],
      image: artisanImage,
    },
    {
      id: 6,
      name: 'Vijay Singh',
      craft: 'Leather Craft',
      location: 'Kolhapur, Maharashtra',
      experience: '22+ years',
      story: 'Vijay specializes in traditional Kolhapuri leather crafts, creating footwear and accessories using time-honored techniques. His work combines traditional craftsmanship with contemporary designs.',
      specialties: ['Kolhapuri Chappals', 'Leather Bags', 'Accessories'],
      image: artisanImage,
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
              Our Talented Artisans
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Meet the skilled craftspeople preserving India's rich cultural heritage through their dedication and artistry. 
              Each artisan brings decades of experience and a unique story to their craft.
            </p>
          </div>

          {/* Artisan Profiles */}
          <div className="space-y-12">
            {artisans.map((artisan) => (
              <Card 
                key={artisan.id} 
                className="overflow-hidden hover:shadow-elevated transition-shadow duration-300 animate-fade-in"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Image */}
                  <div className="md:col-span-1 h-64 md:h-auto overflow-hidden">
                    <img
                      src={artisan.image}
                      alt={artisan.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="md:col-span-2 p-6">
                    <CardHeader className="p-0 mb-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="font-serif text-3xl mb-2">{artisan.name}</CardTitle>
                          <CardDescription className="text-primary text-lg font-medium">
                            {artisan.craft}
                          </CardDescription>
                        </div>
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <Award size={14} />
                          {artisan.experience}
                        </Badge>
                      </div>
                      <div className="flex items-center text-muted-foreground mt-2">
                        <MapPin size={16} className="mr-1" />
                        {artisan.location}
                      </div>
                    </CardHeader>

                    <CardContent className="p-0 space-y-4">
                      <p className="text-foreground leading-relaxed">{artisan.story}</p>
                      
                      <div>
                        <h4 className="font-semibold mb-2">Specialties:</h4>
                        <div className="flex flex-wrap gap-2">
                          {artisan.specialties.map((specialty, index) => (
                            <Badge key={index} variant="outline" className="border-primary text-primary">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Artisans;
