import { Check, Users, Bed, Mountain, Wifi, Coffee, Tv, Wind } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface RoomsPageProps {
  onNavigate: (page: string) => void;
}

export function RoomsPage({ onNavigate }: RoomsPageProps) {
  const rooms = [
    {
      id: 1,
      name: 'Deluxe Mountain View',
      price: 3500,
      image: 'https://images.unsplash.com/photo-1648766378129-11c3d8d0da05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWx1eGUlMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzY3ODg5MTY4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      capacity: 2,
      beds: '1 King Bed',
      size: '320 sq ft',
      amenities: ['Mountain View', 'Free Wi-Fi', 'LED TV', 'Mini Bar', 'Air Conditioning', 'Hot Water'],
      featured: true
    },
    {
      id: 2,
      name: 'Premium Suite',
      price: 5500,
      image: 'https://images.unsplash.com/photo-1632598024410-3d8f24daab57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWl0ZSUyMGhvdGVsJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY3ODg5MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      capacity: 3,
      beds: '1 King Bed + Sofa',
      size: '480 sq ft',
      amenities: ['Panoramic View', 'Free Wi-Fi', 'Smart TV', 'Premium Minibar', 'Living Area', 'Balcony'],
      featured: true
    },
    {
      id: 3,
      name: 'Mountain View Standard',
      price: 2800,
      image: 'https://images.unsplash.com/photo-1659973764690-47ed53f64829?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHZpZXclMjB3aW5kb3d8ZW58MXx8fHwxNzY3NzY3MDA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      capacity: 2,
      beds: '1 Queen Bed',
      size: '280 sq ft',
      amenities: ['Mountain View', 'Free Wi-Fi', 'LED TV', 'Tea/Coffee', 'Air Conditioning', 'Hot Water'],
      featured: false
    },
    {
      id: 4,
      name: 'Family Suite',
      price: 6500,
      image: 'https://images.unsplash.com/photo-1765852550350-be1815fe67ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBob3RlbCUyMHJvb218ZW58MXx8fHwxNzY3ODg5MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      capacity: 4,
      beds: '2 Queen Beds',
      size: '550 sq ft',
      amenities: ['Mountain View', 'Free Wi-Fi', 'Smart TV', 'Kitchenette', 'Separate Living Room', 'Balcony'],
      featured: false
    },
    {
      id: 5,
      name: 'Executive Deluxe',
      price: 4200,
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb218ZW58MXx8fHwxNzY3ODgzNTQyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      capacity: 2,
      beds: '1 King Bed',
      size: '380 sq ft',
      amenities: ['Himalayan View', 'Free Wi-Fi', 'Smart TV', 'Work Desk', 'Premium Toiletries', 'Coffee Machine'],
      featured: false
    },
    {
      id: 6,
      name: 'Honeymoon Suite',
      price: 7500,
      image: 'https://images.unsplash.com/photo-1648766378129-11c3d8d0da05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWx1eGUlMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzY3ODg5MTY4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      capacity: 2,
      beds: '1 King Bed',
      size: '600 sq ft',
      amenities: ['Sunset View', 'Free Wi-Fi', 'Smart TV', 'Jacuzzi', 'Private Balcony', 'Complimentary Champagne'],
      featured: true
    }
  ];

  const commonAmenities = [
    { icon: Wifi, name: 'Free Wi-Fi' },
    { icon: Mountain, name: 'Mountain Views' },
    { icon: Coffee, name: 'Room Service' },
    { icon: Tv, name: 'LED TV' },
    { icon: Wind, name: 'Air Conditioning' },
    { icon: Bed, name: 'Premium Bedding' }
  ];

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl mb-4" style={{ fontWeight: 700 }}>
            Our Rooms & Suites
          </h1>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto text-lg">
            Discover comfort and elegance in every room, each designed with stunning mountain views
          </p>
        </div>
      </section>

      {/* Common Amenities */}
      <section className="py-12 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {commonAmenities.map((amenity, idx) => {
              const Icon = amenity.icon;
              return (
                <div key={idx} className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">{amenity.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {rooms.map((room) => (
              <div
                key={room.id}
                className="bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-56 md:h-64 overflow-hidden">
                  {room.featured && (
                    <div className="absolute top-4 left-4 z-10 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs" style={{ fontWeight: 600 }}>
                      POPULAR
                    </div>
                  )}
                  <ImageWithFallback
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl mb-2" style={{ fontWeight: 600 }}>
                    {room.name}
                  </h3>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{room.capacity} Guests</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bed className="w-4 h-4" />
                      <span>{room.beds}</span>
                    </div>
                  </div>

                  <div className="text-sm text-muted-foreground mb-4">
                    Room Size: {room.size}
                  </div>

                  {/* Amenities */}
                  <div className="mb-6">
                    <div className="text-sm mb-2" style={{ fontWeight: 600 }}>Amenities:</div>
                    <div className="grid grid-cols-2 gap-2">
                      {room.amenities.slice(0, 6).map((amenity, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-sm text-muted-foreground">
                          <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-xs">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price & Book */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <div className="text-sm text-muted-foreground">Starting from</div>
                      <div className="text-2xl text-primary" style={{ fontWeight: 700 }}>
                        ₹{room.price.toLocaleString()}
                        <span className="text-sm text-muted-foreground" style={{ fontWeight: 400 }}>/night</span>
                      </div>
                    </div>
                    <button
                      onClick={() => onNavigate('contact')}
                      className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg hover:bg-primary/90 transition-colors text-sm"
                      style={{ fontWeight: 600 }}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ fontWeight: 700 }}>
            Can't Decide Which Room?
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Contact our team and we'll help you find the perfect room for your stay
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-primary text-primary-foreground px-8 py-3.5 rounded-lg hover:bg-primary/90 transition-all hover:scale-105 text-lg"
            style={{ fontWeight: 600 }}
          >
            Get in Touch
          </button>
        </div>
      </section>
    </div>
  );
}
