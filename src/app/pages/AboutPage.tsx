import { Heart, Award, Users, Clock, Target, Shield } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Guest First',
      description: 'Every decision we make is centered around providing exceptional experiences for our guests'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in hospitality, comfort, and service quality'
    },
    {
      icon: Shield,
      title: 'Sustainability',
      description: 'We are committed to preserving the natural beauty of the Himalayas for future generations'
    },
    {
      icon: Target,
      title: 'Authenticity',
      description: 'Experience genuine Sikkimese culture and hospitality in every interaction'
    }
  ];

  const milestones = [
    { year: '2009', title: 'Hotel Founded', description: 'Started with a vision to share the beauty of Gangtok' },
    { year: '2012', title: 'Expansion', description: 'Added 25 more premium rooms with mountain views' },
    { year: '2017', title: 'Award Winner', description: 'Recognized as Best Mountain Resort in Sikkim' },
    { year: '2024', title: 'Modern Upgrades', description: 'Renovated all rooms with contemporary amenities' }
  ];

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl mb-4" style={{ fontWeight: 700 }}>
            About Hotel Greenery View
          </h1>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto text-lg">
            Where nature meets luxury in the heart of the Himalayas
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative h-[350px] md:h-[450px] lg:h-[550px] rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1723465308831-29da05e011f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzY3ODg5MjE4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Hotel Greenery View Exterior"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 text-primary mb-4">
                <Users className="w-5 h-5" />
                <span className="text-sm" style={{ fontWeight: 600 }}>OUR STORY</span>
              </div>
              <h2 className="text-3xl md:text-4xl mb-6" style={{ fontWeight: 700 }}>
                A Legacy of Himalayan Hospitality
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Established in 2009, Hotel Greenery View was born from a passion to share the breathtaking beauty of Gangtok with travelers from around the world. Nestled at 5,410 feet above sea level, our hotel offers an unparalleled vantage point to witness the majesty of the Kanchenjunga range.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Over the years, we have grown from a small boutique property to one of Gangtok's most beloved mountain resorts. Yet, we've never lost sight of what makes us special – genuine warmth, personalized service, and an unwavering commitment to showcasing the natural splendor of Sikkim.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Each room is thoughtfully designed to frame the mountain views, while our team ensures that every guest feels like part of our extended family. We believe that a stay at Hotel Greenery View is not just accommodation – it's an immersion into the peaceful rhythm of mountain life.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
                <div>
                  <div className="text-3xl text-primary mb-1" style={{ fontWeight: 700 }}>15+</div>
                  <div className="text-sm text-muted-foreground">Years of Service</div>
                </div>
                <div>
                  <div className="text-3xl text-primary mb-1" style={{ fontWeight: 700 }}>50+</div>
                  <div className="text-sm text-muted-foreground">Premium Rooms</div>
                </div>
                <div>
                  <div className="text-3xl text-primary mb-1" style={{ fontWeight: 700 }}>1000+</div>
                  <div className="text-sm text-muted-foreground">Happy Guests</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontWeight: 700 }}>
              Our Values
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at Hotel Greenery View
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div
                  key={idx}
                  className="bg-card rounded-xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg" style={{ fontWeight: 600 }}>
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location & Views */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="flex items-center gap-2 text-primary mb-4">
                <Clock className="w-5 h-5" />
                <span className="text-sm" style={{ fontWeight: 600 }}>PRIME LOCATION</span>
              </div>
              <h2 className="text-3xl md:text-4xl mb-6" style={{ fontWeight: 700 }}>
                Perfect Position in Gangtok
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Strategically located near MG Marg, Gangtok's vibrant heart, Hotel Greenery View offers the best of both worlds – easy access to the city's attractions and serene mountain views that make you feel worlds away from urban chaos.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Wake up to the sight of mist-covered peaks, spend your day exploring nearby monasteries and viewpoints, and return to the comfort of our cozy rooms. We're just minutes away from popular destinations like Tsomgo Lake, Rumtek Monastery, and the Hanuman Tok viewpoint.
              </p>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <div className="mb-1" style={{ fontWeight: 600 }}>5 minutes to MG Marg</div>
                    <div className="text-sm text-muted-foreground">Shopping, dining, and entertainment hub</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <div className="mb-1" style={{ fontWeight: 600 }}>15 minutes to Rumtek Monastery</div>
                    <div className="text-sm text-muted-foreground">Historic Buddhist monastery and cultural center</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <div className="mb-1" style={{ fontWeight: 600 }}>40 minutes to Tsomgo Lake</div>
                    <div className="text-sm text-muted-foreground">Stunning glacial lake at 12,000 feet</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-[350px] md:h-[450px] lg:h-[550px] rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1567790484933-44b83527e991?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBncmVlbiUyMGZvcmVzdHxlbnwxfHx8fDE3Njc4ODkyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Nature surrounding hotel"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontWeight: 700 }}>
              Our Journey
            </h2>
            <p className="text-primary-foreground/90 max-w-2xl mx-auto">
              Key milestones in our 15-year journey of hospitality excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, idx) => (
              <div key={idx} className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
                  <span className="text-2xl" style={{ fontWeight: 700 }}>{milestone.year}</span>
                </div>
                <h3 className="mb-2 text-lg" style={{ fontWeight: 600 }}>
                  {milestone.title}
                </h3>
                <p className="text-primary-foreground/80 text-sm">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
