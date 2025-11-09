import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Clock, Users } from 'lucide-react';
import potteryImage from '@/assets/pottery-crafts.jpg';
import textilesImage from '@/assets/textiles-showcase.jpg';
import artisanImage from '@/assets/artisan-weaving.jpg';

const Skills = () => {
  const demonstrations = [
    {
      id: 1,
      title: 'The Art of Handloom Weaving',
      artisan: 'Lakshmi Devi',
      duration: '15 min',
      difficulty: 'Intermediate',
      views: '2.5K',
      description: 'Learn the intricate process of traditional handloom weaving, from setting up the loom to creating complex patterns that have been passed down through generations.',
      techniques: ['Loom Setup', 'Pattern Design', 'Threading', 'Weaving Techniques'],
      image: textilesImage,
    },
    {
      id: 2,
      title: 'Traditional Pottery: Shaping Clay',
      artisan: 'Ramesh Kumar',
      duration: '20 min',
      difficulty: 'Beginner',
      views: '3.2K',
      description: 'Discover the ancient art of pottery making, from preparing clay to shaping beautiful vessels on the traditional potter\'s wheel using techniques perfected over centuries.',
      techniques: ['Clay Preparation', 'Wheel Throwing', 'Shaping', 'Finishing'],
      image: potteryImage,
    },
    {
      id: 3,
      title: 'Block Printing with Natural Dyes',
      artisan: 'Meena Kumari',
      duration: '18 min',
      difficulty: 'Intermediate',
      views: '1.8K',
      description: 'Explore the vibrant world of block printing, learning how to create natural dyes from plants and use hand-carved wooden blocks to create stunning textile patterns.',
      techniques: ['Block Carving', 'Natural Dye Making', 'Pattern Registration', 'Printing Process'],
      image: textilesImage,
    },
    {
      id: 4,
      title: 'Madhubani Painting Techniques',
      artisan: 'Kamala Sharma',
      duration: '25 min',
      difficulty: 'Advanced',
      views: '1.5K',
      description: 'Master the intricate art of Madhubani painting with its distinctive geometric patterns and vibrant natural colors, telling stories through traditional motifs.',
      techniques: ['Pattern Design', 'Natural Pigments', 'Brush Techniques', 'Color Theory'],
      image: artisanImage,
    },
    {
      id: 5,
      title: 'Bamboo Weaving Fundamentals',
      artisan: 'Suresh Patel',
      duration: '22 min',
      difficulty: 'Beginner',
      views: '2.1K',
      description: 'Learn the sustainable craft of bamboo weaving, transforming this versatile material into functional and beautiful items using traditional techniques.',
      techniques: ['Bamboo Treatment', 'Basic Weaving', 'Pattern Making', 'Finishing'],
      image: potteryImage,
    },
    {
      id: 6,
      title: 'Leather Craft Essentials',
      artisan: 'Vijay Singh',
      duration: '30 min',
      difficulty: 'Intermediate',
      views: '1.9K',
      description: 'Discover the art of traditional Kolhapuri leather crafting, from selecting and treating leather to creating beautiful, durable footwear and accessories.',
      techniques: ['Leather Selection', 'Cutting', 'Stitching', 'Finishing'],
      image: artisanImage,
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-secondary text-secondary-foreground';
      case 'Intermediate':
        return 'bg-accent text-accent-foreground';
      case 'Advanced':
        return 'bg-primary text-primary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12 animate-slide-up">
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4 bg-gradient-warm bg-clip-text text-transparent">
              Skill Demonstrations
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Watch master artisans demonstrate their craft, revealing the intricate processes and unique techniques 
              that bring each handmade treasure to life.
            </p>
          </div>

          {/* Demonstrations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {demonstrations.map((demo) => (
              <Card 
                key={demo.id} 
                className="overflow-hidden hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 animate-fade-in"
              >
                {/* Thumbnail */}
                <div className="relative h-64 overflow-hidden group cursor-pointer">
                  <img
                    src={demo.image}
                    alt={demo.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                      <Play className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" />
                    </div>
                  </div>
                  <Badge 
                    className={`absolute top-4 right-4 ${getDifficultyColor(demo.difficulty)}`}
                  >
                    {demo.difficulty}
                  </Badge>
                </div>

                {/* Content */}
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">{demo.title}</CardTitle>
                  <CardDescription className="text-primary font-medium">
                    by {demo.artisan}
                  </CardDescription>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {demo.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={14} />
                      {demo.views} views
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{demo.description}</p>
                  
                  <div>
                    <h4 className="font-semibold mb-2 text-sm">What You'll Learn:</h4>
                    <div className="flex flex-wrap gap-2">
                      {demo.techniques.map((technique, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {technique}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Skills;
