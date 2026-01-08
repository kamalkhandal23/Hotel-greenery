import { useState } from 'react';
import { X } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  const galleryImages = [
    {
      src: 'https://images.unsplash.com/photo-1702781577240-170f5b107ffd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGhpbWFsYXlhbiUyMHZpZXd8ZW58MXx8fHwxNzY3ODg5MTIxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Himalayan Mountain View',
      category: 'Mountain Views'
    },
    {
      src: 'https://images.unsplash.com/photo-1628837234647-b35db4740c85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5yaXNlJTIwbW91bnRhaW4lMjBnYW5ndG9rfGVufDF8fHx8MTc2Nzg4OTIxOHww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Sunrise over mountains',
      category: 'Sunrise & Sunset'
    },
    {
      src: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb218ZW58MXx8fHwxNzY3ODgzNTQyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Luxury Hotel Room',
      category: 'Rooms'
    },
    {
      src: 'https://images.unsplash.com/photo-1648766378129-11c3d8d0da05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWx1eGUlMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzY3ODg5MTY4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Deluxe Room Interior',
      category: 'Rooms'
    },
    {
      src: 'https://images.unsplash.com/photo-1742311313323-c929faf64332?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBoaW1hbGF5YW4lMjBwZWFrc3xlbnwxfHx8fDE3Njc4ODkyMTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Sunset over Himalayan peaks',
      category: 'Sunrise & Sunset'
    },
    {
      src: 'https://images.unsplash.com/photo-1558277872-bb3f50054da2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGxvYmJ5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY3ODg5MjE5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Hotel Lobby',
      category: 'Hotel Facilities'
    },
    {
      src: 'https://images.unsplash.com/photo-1659973764690-47ed53f64829?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHZpZXclMjB3aW5kb3d8ZW58MXx8fHwxNzY3NzY3MDA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Mountain View from Window',
      category: 'Mountain Views'
    },
    {
      src: 'https://images.unsplash.com/photo-1632598024410-3d8f24daab57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWl0ZSUyMGhvdGVsJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY3ODg5MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Premium Suite',
      category: 'Rooms'
    },
    {
      src: 'https://images.unsplash.com/photo-1604161926875-bb58f9a0d81b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjB3ZWxsbmVzcyUyMGhvdGVsfGVufDF8fHx8MTc2Nzg4OTIxOXww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Spa & Wellness',
      category: 'Hotel Facilities'
    },
    {
      src: 'https://images.unsplash.com/photo-1567790484933-44b83527e991?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBncmVlbiUyMGZvcmVzdHxlbnwxfHx8fDE3Njc4ODkyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Nature Surroundings',
      category: 'Mountain Views'
    },
    {
      src: 'https://images.unsplash.com/photo-1723465308831-29da05e011f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzY3ODg5MjE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Hotel Exterior',
      category: 'Hotel Facilities'
    },
    {
      src: 'https://images.unsplash.com/photo-1642991640594-81a565e3aa0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHJlc3RhdXJhbnQlMjBkaW5pbmd8ZW58MXx8fHwxNzY3ODg5MTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Restaurant & Dining',
      category: 'Hotel Facilities'
    }
  ];

  const categories = ['All', 'Rooms', 'Mountain Views', 'Sunrise & Sunset', 'Hotel Facilities'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl mb-4" style={{ fontWeight: 700 }}>
            Gallery
          </h1>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto text-lg">
            Discover the beauty of Hotel Greenery View through our collection of stunning images
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-muted sticky top-16 md:top-20 z-40 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg transition-all text-sm md:text-base ${
                  activeCategory === category
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-card text-foreground hover:bg-card/80 shadow-sm'
                }`}
                style={{ fontWeight: activeCategory === category ? 600 : 500 }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredImages.map((image, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedImage(image)}
                className="relative h-64 md:h-72 lg:h-80 rounded-lg overflow-hidden cursor-pointer group shadow-md hover:shadow-xl transition-all"
              >
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div>
                    <div className="text-white text-sm mb-1" style={{ fontWeight: 600 }}>
                      {image.alt}
                    </div>
                    <div className="text-white/80 text-xs">
                      {image.category}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <ImageWithFallback
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
            />
            <div className="text-center mt-4">
              <div className="text-white text-lg mb-1" style={{ fontWeight: 600 }}>
                {selectedImage.alt}
              </div>
              <div className="text-white/70 text-sm">
                {selectedImage.category}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
