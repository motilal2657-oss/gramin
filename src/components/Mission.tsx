import { Target, Users, Globe, Heart } from 'lucide-react';

const Mission = () => {
  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Fair Trade',
      description: 'Direct transactions ensuring artisans receive fair compensation for their craftsmanship.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Community Focus',
      description: 'Building sustainable livelihoods and preserving traditional skills in rural communities.',
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Reach',
      description: 'Connecting local artisans with national and international markets seamlessly.',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Cultural Heritage',
      description: 'Preserving invaluable traditional crafts and techniques for future generations.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-earth text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Our Mission
          </h2>
          <p className="text-lg opacity-90 max-w-3xl mx-auto">
            Establishing sustainable connections between talented rural Indian artisans and global markets, 
            fostering economic growth while preserving invaluable cultural heritage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="text-center p-6 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 animate-fade-in"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary text-secondary-foreground mb-4">
                {value.icon}
              </div>
              <h3 className="font-serif text-xl font-bold mb-2">{value.title}</h3>
              <p className="text-sm opacity-90">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mission;
