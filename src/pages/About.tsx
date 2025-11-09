import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Users, Lightbulb, TrendingUp } from 'lucide-react';
import heroImage from '@/assets/hero-artisan.jpg';

const About = () => {
  const team = [
    { name: 'Team CodeBrigade', role: 'AKGEC, Ghaziabad', description: 'A passionate team of innovators dedicated to bridging the gap between rural artisans and global markets.' },
  ];

  const features = [
    {
      icon: <Target className="w-10 h-10" />,
      title: 'The Problem',
      description: 'Rural Indian artisans possess incredible skills and create beautiful handicrafts, but face limited visibility and market access. Traditional distribution channels often exploit their work, leaving them with minimal profits.',
    },
    {
      icon: <Lightbulb className="w-10 h-10" />,
      title: 'Our Solution',
      description: 'GrameenKala creates a direct digital bridge between artisans and customers worldwide. We eliminate intermediaries, ensuring fair compensation while sharing the rich stories and skills behind each craft.',
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: 'Community Impact',
      description: 'By connecting artisans with global markets, we help create sustainable livelihoods for rural families while preserving invaluable cultural heritage and traditional craftsmanship techniques.',
    },
    {
      icon: <TrendingUp className="w-10 h-10" />,
      title: 'Future Vision',
      description: 'We aim to expand our platform to reach artisans across India, incorporating AI-driven recommendations and immersive virtual reality workshops to enhance the shopping and learning experience.',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-20">
        {/* Hero Section */}
        <section 
          className="relative h-96 flex items-center justify-center mb-20"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(42, 40, 96, 0.8), rgba(42, 40, 96, 0.6)), url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="text-center animate-fade-in">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary-foreground mb-4">
              About GrameenKala
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto px-4">
              Stories, Skills, and Sustainability from Rural India
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4">
          {/* Mission Statement */}
          <div className="max-w-4xl mx-auto text-center mb-16 animate-slide-up">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To establish a sustainable connection between talented rural Indian artisans and wider national and 
              international markets, fostering economic growth and preserving invaluable cultural heritage. We believe 
              every handmade treasure carries a story worth sharing and every artisan deserves fair recognition for their craft.
            </p>
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="p-6 hover:shadow-elevated transition-shadow duration-300 animate-fade-in"
              >
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-gradient-warm flex items-center justify-center mb-4 text-primary-foreground">
                    {feature.icon}
                  </div>
                  <CardTitle className="font-serif text-2xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Team Section */}
          <div className="mb-20">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12 animate-slide-up">
              The Team
            </h2>
            <div className="max-w-2xl mx-auto">
              {team.map((member, index) => (
                <Card key={index} className="p-8 text-center hover:shadow-elevated transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="font-serif text-2xl mb-2">{member.name}</CardTitle>
                    <p className="text-primary font-medium">{member.role}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Values Section */}
          <div className="bg-gradient-earth text-primary-foreground rounded-lg p-12 text-center animate-fade-in">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
              {['Fair Trade', 'Sustainability', 'Cultural Heritage', 'Ethical Sourcing'].map((value, index) => (
                <div key={index} className="p-6 rounded-lg bg-white/10 backdrop-blur-sm">
                  <h3 className="font-serif text-xl font-bold">{value}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
