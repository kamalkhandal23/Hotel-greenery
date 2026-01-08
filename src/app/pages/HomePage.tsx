import { Mountain, Wifi, UtensilsCrossed, Trees, Star, MapPin, Award } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: Mountain,
      title: 'Mountain View Rooms',
      description: 'Wake up to stunning Himalayan views from your window'
    },
    {
      icon: Wifi,
      title: 'Free High-Speed Wi-Fi',
      description: 'Stay connected with complimentary internet throughout the hotel'
    },
    {
      icon: UtensilsCrossed,
      title: 'Multi-Cuisine Restaurant',
      description: 'Experience authentic local and international delicacies'
    },
    {
      icon: Trees,
      title: 'Peaceful Environment',
      description: 'Surrounded by nature for a tranquil mountain escape'
    }
  ];

  const stats = [
    { number: '50+', label: 'Premium Rooms' },
    { number: '1000+', label: 'Happy Guests' },
    { number: '4.8', label: 'Guest Rating' },
    { number: '15+', label: 'Years Experience' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50 z-10" />
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1702781577240-170f5b107ffd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGhpbWFsYXlhbiUyMHZpZXd8ZW58MXx8fHwxNzY3ODg5MTIxfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Himalayan Mountain View"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-white" />
            <span className="text-white/90 text-sm md:text-base">Gangtok, Sikkim</span>
          </div>
          <h1 className="text-white mb-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl" style={{ fontWeight: 700, lineHeight: 1.2 }}>
            Wake Up to the Beauty of<br />Gangtok's Mountains
          </h1>
          <p className="text-white/90 mb-8 text-base md:text-lg max-w-2xl mx-auto">
            Experience luxury and tranquility in the heart of the Himalayas. Your perfect mountain getaway awaits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('rooms')}
              className="bg-primary text-primary-foreground px-8 py-3.5 rounded-lg hover:bg-primary/90 transition-all hover:scale-105 text-base md:text-lg"
              style={{ fontWeight: 600 }}
            >
              Book Now
            </button>
            <button
              onClick={() => onNavigate('rooms')}
              className="bg-white/95 text-foreground px-8 py-3.5 rounded-lg hover:bg-white transition-all hover:scale-105 text-base md:text-lg"
              style={{ fontWeight: 600 }}
            >
              View Rooms
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl md:text-4xl lg:text-5xl mb-2" style={{ fontWeight: 700 }}>
                  {stat.number}
                </div>
                <div className="text-primary-foreground/80 text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontWeight: 700 }}>
              Why Choose Hotel Greenery View
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover premium amenities and services designed for your comfort and convenience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="bg-card rounded-xl p-6 md:p-8 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg" style={{ fontWeight: 600 }}>
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb218ZW58MXx8fHwxNzY3ODgzNTQyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Luxury Hotel Room"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 text-primary mb-4">
                <Award className="w-5 h-5" />
                <span className="text-sm" style={{ fontWeight: 600 }}>PREMIUM HOSPITALITY</span>
              </div>
              <h2 className="text-3xl md:text-4xl mb-6" style={{ fontWeight: 700 }}>
                Welcome to Your Mountain Paradise
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Nestled in the heart of Gangtok, Hotel Greenery View offers an unparalleled experience of comfort, luxury, and natural beauty. Each of our thoughtfully designed rooms provides breathtaking views of the majestic Himalayas.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Whether you're seeking a romantic getaway, a family vacation, or a peaceful solo retreat, our dedicated team ensures your stay is nothing short of exceptional.
              </p>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-accent fill-accent" />
                  <Star className="w-5 h-5 text-accent fill-accent" />
                  <Star className="w-5 h-5 text-accent fill-accent" />
                  <Star className="w-5 h-5 text-accent fill-accent" />
                  <Star className="w-5 h-5 text-accent fill-accent" />
                </div>
                <span className="text-muted-foreground text-sm">Rated 4.8/5 by our guests</span>
              </div>

              <button
                onClick={() => onNavigate('about')}
                className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg hover:bg-secondary/90 transition-colors"
                style={{ fontWeight: 600 }}
              >
                Learn More About Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ fontWeight: 700 }}>
            Ready for Your Mountain Escape?
          </h2>
          <p className="text-primary-foreground/90 mb-8 text-lg">
            Book your stay today and experience the magic of the Himalayas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('rooms')}
              className="bg-white text-primary px-8 py-3.5 rounded-lg hover:bg-white/90 transition-all hover:scale-105 text-lg"
              style={{ fontWeight: 600 }}
            >
              Explore Rooms
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="bg-white/10 border-2 border-white text-white px-8 py-3.5 rounded-lg hover:bg-white/20 transition-all text-lg"
              style={{ fontWeight: 600 }}
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
