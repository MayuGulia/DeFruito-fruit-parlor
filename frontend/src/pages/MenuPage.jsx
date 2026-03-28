import { motion } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import SEOHead from '../components/SEOHead';

const MenuPage = () => {
  const menuSections = [
    {
      id: 'juice-lab',
      title: 'The Juice Lab',
      tagline: 'Cold-pressed. Sun-ripened. Bursting with life.',
      description: 'Pure fruit, zero compromise. Our cold-pressed juices are crafted fresh every day — no preservatives, no shortcuts. From classic orange to exotic seasonal blends, every sip is a taste of nature at its peak.',
      image: 'https://images.pexels.com/photos/33789253/pexels-photo-33789253.jpeg',
      items: [
        { name: 'Fresh Orange Juice', description: 'Pure, freshly squeezed orange juice', tag: 'Bestseller' },
        { name: 'Mix Fruit Juice', description: 'A refreshing blend of seasonal fruits', tag: 'Popular' },
        { name: 'Watermelon Fresh', description: 'Crisp and cooling watermelon juice' },
        { name: 'Pineapple Punch', description: 'Tropical pineapple freshness' },
        { name: 'Pomegranate Bliss', description: 'Antioxidant-rich pomegranate juice' },
        { name: 'Seasonal Special', description: 'Limited edition fruit of the season', tag: 'Limited' }
      ]
    },
    {
      id: 'thick-shakes',
      title: 'Thick Shake Gallery',
      tagline: 'Indulgently thick. Outrageously delicious.',
      description: 'Life\'s too short for thin shakes. Our Thick Shake Gallery is a celebration of excess — creamy, loaded, and made with real fruit and premium ingredients. Pick your pleasure.',
      image: 'https://images.pexels.com/photos/3727250/pexels-photo-3727250.jpeg',
      items: [
        { name: 'Strawberry Stunning', description: 'Creamy strawberry shake with fresh berries', tag: 'Bestseller' },
        { name: 'KitKat Kite', description: 'Loaded with KitKat chunks and chocolate', tag: 'Popular' },
        { name: 'Snickers Sting', description: 'Peanuts, caramel, and chocolate bliss' },
        { name: 'Oreo Obsession', description: 'Crushed Oreos in creamy shake' },
        { name: 'Mango Majesty', description: 'Alphonso mango thick shake' },
        { name: 'Banana Butterscotch', description: 'Classic banana with butterscotch swirl' }
      ]
    },
    {
      id: 'coffee-cloud',
      title: 'The Coffee Cloud',
      tagline: 'Artisanal coffee, reimagined with a tropical twist.',
      description: 'Meet our showstopper — the Coconut Cloud Coffee. A dreamy, cloud-soft signature brew that has become East Delhi\'s most Instagrammed drink. Because coffee should be an experience, not just a habit.',
      image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
      items: [
        { name: 'Coconut Cloud Coffee', description: 'Signature fluffy coconut coffee creation', tag: 'Signature' },
        { name: 'Classic Cold Brew', description: 'Smooth, slow-steeped cold coffee' },
        { name: 'Hazelnut Heaven', description: 'Rich hazelnut-infused cold coffee' },
        { name: 'Caramel Macchiato', description: 'Sweet caramel with espresso' },
        { name: 'Mocha Madness', description: 'Chocolate and coffee perfection' },
        { name: 'Vanilla Velvet', description: 'Creamy vanilla cold coffee' }
      ]
    },
    {
      id: 'kulfi-creamery',
      title: 'Kulfi & Creamery',
      tagline: 'Traditional flavours. Premium craft.',
      description: 'Our Kulfi & Creamery brings back the joy of slow-frozen, handcrafted kulfis — made with the finest ingredients and laced with real fruit. Cool down the right way.',
      image: 'https://images.pexels.com/photos/30569262/pexels-photo-30569262.jpeg',
      items: [
        { name: 'Fruit Kulfi', description: 'Traditional kulfi with fresh fruit', tag: 'Bestseller' },
        { name: 'Mango Ice Cream', description: 'Pure Alphonso mango cream' },
        { name: 'Assorted Fruit Bowl', description: 'Fresh cut fruits with ice cream' },
        { name: 'Malai Kulfi', description: 'Classic creamy malai kulfi' },
        { name: 'Pista Kulfi', description: 'Rich pistachio kulfi' },
        { name: 'Seasonal Fruit Parfait', description: 'Layered fruits with cream', tag: 'Limited' }
      ]
    },
    {
      id: 'pantry',
      title: 'Gourmet Pantry',
      tagline: 'Stock your home with nature\'s finest.',
      description: 'Premium dry fruits, imported confectionery, and bottled essentials — curated for those who refuse to compromise on quality.',
      image: 'https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg',
      items: [
        { name: 'Premium Almonds', description: 'California almonds, handpicked quality' },
        { name: 'Cashew Selection', description: 'Whole cashews, perfectly roasted' },
        { name: 'Pistachio Supreme', description: 'Iranian pistachios, salted & roasted' },
        { name: 'Imported Chocolates', description: 'Artisanal chocolate collection' },
        { name: 'Mixed Dry Fruits', description: 'Curated dry fruit assortment' },
        { name: 'Bottled Milk', description: 'Premium fresh dairy' }
      ]
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <>
      <SEOHead
        title="Full Menu | Da Fruito — Fresh Juices, Shakes & Kulfis in East Delhi"
        description="Explore Da Fruito's full menu — cold-pressed juices, thick shakes, Coconut Cloud Coffee, gourmet kulfis, and premium dry fruits. Order on Swiggy today."
        canonical="https://www.dafruito.in/menu"
      />

      <div className="main-content pt-20" data-testid="menu-page">
        {/* Hero Banner */}
        <section className="relative py-20 md:py-28 bg-[#0A3B2C]">
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.pexels.com/photos/36160361/pexels-photo-36160361.jpeg"
              alt="Fresh drinks at Da Fruito"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FDFBF7] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
                data-testid="menu-h1"
              >
                The Full Da Fruito Menu
              </h1>
              <p className="text-[#FDFBF7]/80 text-lg max-w-xl mx-auto mb-8">
                Every Sip, Every Bite — Crafted for Perfection
              </p>
              <a
                href="https://www.swiggy.com/city/delhi/da-fruito-shahdara-vivek-vihar-rest1148632"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0A2E22] px-8 py-4 rounded-full font-medium hover:bg-[#C5A059] transition-colors"
                data-testid="menu-order-cta"
              >
                Order on Swiggy <ArrowRight size={20} />
              </a>
            </motion.div>
          </div>
        </section>

        {/* Menu Sections */}
        {menuSections.map((section, sectionIndex) => (
          <section
            key={section.id}
            id={section.id}
            className={`py-20 md:py-28 ${sectionIndex % 2 === 0 ? 'bg-[#FDFBF7]' : 'bg-white'}`}
            data-testid={`menu-section-${section.id}`}
          >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                {/* Image */}
                <motion.div
                  initial={{ opacity: 0, x: sectionIndex % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`${sectionIndex % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <div className="img-hover-container rounded-3xl overflow-hidden shadow-xl">
                    <img
                      src={section.image}
                      alt={`${section.title} at Da Fruito, premium juice bar East Delhi`}
                      className="w-full h-[300px] md:h-[400px] object-cover"
                      loading="lazy"
                    />
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: sectionIndex % 2 === 0 ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`${sectionIndex % 2 === 1 ? 'lg:order-1' : ''}`}
                >
                  <div className="gold-line mb-6" />
                  <h2 
                    className="text-3xl sm:text-4xl font-semibold text-[#0A2E22] mb-2"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {section.title}
                  </h2>
                  <p className="text-[#D4AF37] font-medium mb-4">{section.tagline}</p>
                  <p className="text-[#0A2E22]/70 mb-8">{section.description}</p>

                  {/* Items Grid */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {section.items.map((item, index) => (
                      <motion.div
                        key={item.name}
                        variants={fadeInUp}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-white p-4 rounded-xl border border-[#0F5A43]/10 hover:border-[#0F5A43]/30 hover:shadow-md transition-all"
                      >
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-medium text-[#0A2E22]">{item.name}</h3>
                          {item.tag && (
                            <span className={`text-xs px-2 py-0.5 rounded-full ${
                              item.tag === 'Bestseller' ? 'bg-[#D4AF37]/20 text-[#C5A059]' :
                              item.tag === 'Signature' ? 'bg-[#0F5A43]/10 text-[#0F5A43]' :
                              item.tag === 'Limited' ? 'bg-red-100 text-red-600' :
                              'bg-[#0F5A43]/10 text-[#0F5A43]'
                            }`}>
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-[#0A2E22]/60">{item.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        ))}

        {/* CTA Section */}
        <section className="py-20 md:py-28 bg-[#0F5A43]">
          <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 
                className="text-3xl sm:text-4xl font-semibold text-[#FDFBF7] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Ready to Taste the Difference?
              </h2>
              <p className="text-[#FDFBF7]/80 mb-8">
                Order now on Swiggy or visit us at our Surajmal Vihar or Rohini location.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href="https://www.swiggy.com/city/delhi/da-fruito-shahdara-vivek-vihar-rest1148632"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#D4AF37] text-[#0A2E22] px-8 py-4 rounded-full font-medium hover:bg-[#C5A059] transition-colors"
                  data-testid="menu-bottom-cta"
                >
                  Order on Swiggy
                </a>
                <a
                  href="https://maps.google.com/?q=B8,+DDA+Market,+East+Surajmal+Vihar,+Delhi+110092"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-[#FDFBF7] text-[#FDFBF7] px-8 py-4 rounded-full font-medium hover:bg-[#FDFBF7] hover:text-[#0F5A43] transition-colors"
                >
                  Visit Our Store
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default MenuPage;
