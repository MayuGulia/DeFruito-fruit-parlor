import { useState } from 'react';
import { motion } from 'framer-motion';
import SEOHead from '../components/SEOHead';

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    {
      src: 'https://images.pexels.com/photos/17146376/pexels-photo-17146376.jpeg',
      alt: 'Fresh citrus juice at Da Fruito',
      category: 'Juices'
    },
    {
      src: 'https://images.pexels.com/photos/33789253/pexels-photo-33789253.jpeg',
      alt: 'Fresh orange juice glasses',
      category: 'Juices'
    },
    {
      src: 'https://images.pexels.com/photos/3727250/pexels-photo-3727250.jpeg',
      alt: 'Thick shakes at Da Fruito',
      category: 'Shakes'
    },
    {
      src: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
      alt: 'Coconut Cloud Coffee',
      category: 'Coffee'
    },
    {
      src: 'https://images.pexels.com/photos/30569262/pexels-photo-30569262.jpeg',
      alt: 'Fruit parfait and kulfi',
      category: 'Desserts'
    },
    {
      src: 'https://images.pexels.com/photos/6590916/pexels-photo-6590916.jpeg',
      alt: 'Premium fruit gift basket',
      category: 'Gifting'
    },
    {
      src: 'https://images.pexels.com/photos/5946081/pexels-photo-5946081.jpeg',
      alt: 'Wedding and festive hampers',
      category: 'Gifting'
    },
    {
      src: 'https://images.pexels.com/photos/6479568/pexels-photo-6479568.jpeg',
      alt: 'Corporate gifting solutions',
      category: 'Gifting'
    },
    {
      src: 'https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg',
      alt: 'Premium dry fruits collection',
      category: 'Pantry'
    },
    {
      src: 'https://images.pexels.com/photos/65882/chocolate-dark-coffee-confiserie-65882.jpeg',
      alt: 'Imported chocolates',
      category: 'Pantry'
    },
    {
      src: 'https://images.unsplash.com/photo-1758346970863-003d4f2491cf',
      alt: 'Da Fruito store ambiance',
      category: 'Store'
    },
    {
      src: 'https://images.pexels.com/photos/36160361/pexels-photo-36160361.jpeg',
      alt: 'Refreshing drinks display',
      category: 'Drinks'
    }
  ];

  const categories = ['All', ...new Set(galleryImages.map(img => img.category))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <>
      <SEOHead
        title="Gallery | Da Fruito — Premium Fruit Parlor in East Delhi"
        description="Explore Da Fruito's gallery — fresh juices, signature shakes, artisanal coffee, premium gifting hampers, and more from East Delhi's finest fruit parlor."
        canonical="https://www.dafruito.in/gallery"
      />

      <div className="main-content pt-20" data-testid="gallery-page">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 bg-[#0A3B2C]">
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-16 h-[2px] bg-[#D4AF37] mx-auto mb-6" />
              <h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FDFBF7] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
                data-testid="gallery-h1"
              >
                A Visual Journey Through Freshness
              </h1>
              <p className="text-[#FDFBF7]/80 text-lg max-w-xl mx-auto">
                Explore the vibrant world of Da Fruito — from farm-fresh juices to premium gifting.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-[#FDFBF7] border-b border-[#0F5A43]/10 sticky top-20 z-30">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === category
                      ? 'bg-[#0F5A43] text-[#FDFBF7]'
                      : 'bg-white text-[#0A2E22]/70 hover:bg-[#0F5A43]/10'
                  }`}
                  data-testid={`filter-${category.toLowerCase()}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 md:py-24 bg-[#FDFBF7]" data-testid="gallery-grid">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="masonry-grid">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={`${image.src}-${index}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="masonry-item cursor-pointer group"
                  onClick={() => setSelectedImage(image)}
                  data-testid={`gallery-image-${index}`}
                >
                  <div className="img-hover-container rounded-2xl overflow-hidden shadow-md">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full object-cover"
                      loading="lazy"
                      style={{ 
                        height: index % 3 === 0 ? '350px' : index % 2 === 0 ? '280px' : '320px' 
                      }}
                    />
                    <div className="absolute inset-0 bg-[#0A2E22]/0 group-hover:bg-[#0A2E22]/40 transition-all flex items-end p-4 opacity-0 group-hover:opacity-100">
                      <div>
                        <span className="inline-block bg-[#D4AF37] text-[#0A2E22] text-xs font-semibold px-3 py-1 rounded-full mb-2">
                          {image.category}
                        </span>
                        <p className="text-[#FDFBF7] text-sm">{image.alt}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
            data-testid="lightbox"
          >
            <button
              className="absolute top-4 right-4 text-white text-4xl hover:text-[#D4AF37] transition-colors"
              onClick={() => setSelectedImage(null)}
              aria-label="Close lightbox"
            >
              ×
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
              <span className="inline-block bg-[#D4AF37] text-[#0A2E22] text-xs font-semibold px-3 py-1 rounded-full mb-2">
                {selectedImage.category}
              </span>
              <p className="text-[#FDFBF7] text-sm">{selectedImage.alt}</p>
            </div>
          </motion.div>
        )}

        {/* Instagram CTA */}
        <section className="py-16 md:py-24 bg-white" data-testid="instagram-section">
          <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 
                className="text-3xl sm:text-4xl font-semibold text-[#0A2E22] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Follow the Freshness on Instagram
              </h2>
              <p className="text-[#0A2E22]/70 mb-8">
                See our latest creations, behind-the-scenes moments, and customer features.
              </p>
              <a
                href="https://www.instagram.com/da.fruito"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white px-8 py-4 rounded-full font-medium hover:opacity-90 transition-opacity"
                data-testid="gallery-instagram-cta"
              >
                Follow @da.fruito
              </a>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default GalleryPage;
