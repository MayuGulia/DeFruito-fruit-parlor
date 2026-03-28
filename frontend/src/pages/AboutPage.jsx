import { motion } from 'framer-motion';
import { Star, Leaf, Heart, Users, ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';

const AboutPage = () => {
  const values = [
    {
      icon: Leaf,
      title: 'Freshness First',
      description: 'Every fruit is handpicked, every juice pressed fresh. No preservatives, no shortcuts — just pure, natural goodness.'
    },
    {
      icon: Heart,
      title: 'Crafted with Love',
      description: 'From our signature shakes to our curated gift hampers, everything we create is infused with passion and attention to detail.'
    },
    {
      icon: Users,
      title: 'Community Roots',
      description: 'Born in East Delhi, built for the community. We take pride in being the neighborhood\'s go-to destination for quality and freshness.'
    },
    {
      icon: Star,
      title: 'Premium Quality',
      description: 'We source only the finest ingredients — seasonal fruits, imported dry fruits, and artisanal products that meet our exacting standards.'
    }
  ];

  return (
    <>
      <SEOHead
        title="About Da Fruito | East Delhi's Premium Fruit Parlor & Juice Bar"
        description="Learn the story behind Da Fruito — East Delhi's most-loved fruit experience store. Rated 4.9/5, serving fresh juices, kulfis, and gifting from Surajmal Vihar."
        canonical="https://www.dafruito.in/about"
      />

      <div className="main-content pt-20" data-testid="about-page">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 bg-[#0A3B2C] overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.unsplash.com/photo-1758346970863-003d4f2491cf"
              alt="Da Fruito store interior"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <div className="w-16 h-[2px] bg-[#D4AF37] mb-6" />
              <h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FDFBF7] mb-6"
                style={{ fontFamily: 'Playfair Display, serif' }}
                data-testid="about-h1"
              >
                The Story Behind East Delhi's Sweetest Corner.
              </h1>
              <p className="text-[#FDFBF7]/80 text-lg leading-relaxed">
                Da Fruito was born from a simple belief: that fresh fruit, served beautifully, can be an everyday luxury.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 md:py-28 bg-[#FDFBF7]" data-testid="our-story-section">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="gold-line mb-6" />
                <h2 
                  className="text-3xl sm:text-4xl font-semibold text-[#0A2E22] mb-6"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  From a Dream to East Delhi's Favourite
                </h2>
                <div className="space-y-4 text-[#0A2E22]/70 leading-relaxed">
                  <p>
                    Nestled in the heart of Surajmal Vihar, Da Fruito set out to build something East Delhi had never seen before — a destination where handpicked seasonal fruit meets artisanal craft.
                  </p>
                  <p>
                    What started as a passion for freshness has grown into a community institution. Today, we serve thousands of happy customers across Surajmal Vihar, Laxmi Nagar, Vivek Vihar, and beyond.
                  </p>
                  <p>
                    From our signature farm-to-sip juices to our cloud-soft Coconut Coffee and our curated gifting hampers, every offering at Da Fruito is designed to delight. We don't just serve drinks — we create moments.
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-[#0F5A43]/10">
                  <div>
                    <div className="text-3xl md:text-4xl font-semibold text-[#0F5A43]" style={{ fontFamily: 'Playfair Display, serif' }}>
                      4.9★
                    </div>
                    <div className="text-sm text-[#0A2E22]/60 mt-1">Rating on Justdial</div>
                  </div>
                  <div>
                    <div className="text-3xl md:text-4xl font-semibold text-[#0F5A43]" style={{ fontFamily: 'Playfair Display, serif' }}>
                      58+
                    </div>
                    <div className="text-sm text-[#0A2E22]/60 mt-1">Verified Reviews</div>
                  </div>
                  <div>
                    <div className="text-3xl md:text-4xl font-semibold text-[#0F5A43]" style={{ fontFamily: 'Playfair Display, serif' }}>
                      2
                    </div>
                    <div className="text-sm text-[#0A2E22]/60 mt-1">Locations</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="space-y-4">
                  <div className="img-hover-container rounded-2xl overflow-hidden">
                    <img
                      src="https://images.pexels.com/photos/17146376/pexels-photo-17146376.jpeg"
                      alt="Fresh orange juice at Da Fruito"
                      className="w-full h-48 object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="img-hover-container rounded-2xl overflow-hidden">
                    <img
                      src="https://images.pexels.com/photos/3727250/pexels-photo-3727250.jpeg"
                      alt="Thick shakes at Da Fruito"
                      className="w-full h-64 object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="img-hover-container rounded-2xl overflow-hidden">
                    <img
                      src="https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg"
                      alt="Coffee at Da Fruito"
                      className="w-full h-64 object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="img-hover-container rounded-2xl overflow-hidden">
                    <img
                      src="https://images.pexels.com/photos/6590916/pexels-photo-6590916.jpeg"
                      alt="Fruit basket gifting"
                      className="w-full h-48 object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 md:py-28 bg-white" data-testid="values-section">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="gold-line mx-auto mb-6" />
              <h2 
                className="text-3xl sm:text-4xl font-semibold text-[#0A2E22] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                What We Stand For
              </h2>
              <p className="text-[#0A2E22]/70 max-w-xl mx-auto">
                At Da Fruito, our values guide everything we do — from sourcing to serving.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#FDFBF7] p-6 rounded-2xl border border-[#0F5A43]/10"
                  data-testid={`value-card-${index}`}
                >
                  <div className="w-14 h-14 rounded-full bg-[#0F5A43]/10 flex items-center justify-center mb-4">
                    <value.icon size={28} className="text-[#0F5A43]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0A2E22] mb-2">{value.title}</h3>
                  <p className="text-sm text-[#0A2E22]/60 leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="py-20 md:py-28 bg-[#FDFBF7]" data-testid="offerings-section">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="gold-line mx-auto mb-6" />
              <h2 
                className="text-3xl sm:text-4xl font-semibold text-[#0A2E22] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                More Than Just a Juice Bar
              </h2>
              <p className="text-[#0A2E22]/70 max-w-2xl mx-auto">
                Da Fruito is a complete fruit experience — from refreshing beverages to premium gifting solutions.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: 'Fresh Juices & Shakes',
                  description: 'Farm-to-sip cold-pressed juices and indulgent thick shakes made with real fruit.',
                  image: 'https://images.pexels.com/photos/33789253/pexels-photo-33789253.jpeg'
                },
                {
                  title: 'Artisanal Coffee',
                  description: 'Signature Coconut Cloud Coffee and premium cold brews that redefine coffee.',
                  image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg'
                },
                {
                  title: 'Kulfi & Desserts',
                  description: 'Handcrafted kulfis and fruit bowls using traditional recipes and fresh ingredients.',
                  image: 'https://images.pexels.com/photos/30569262/pexels-photo-30569262.jpeg'
                },
                {
                  title: 'Premium Gifting',
                  description: 'Bespoke fruit baskets, wedding hampers, and corporate gifting solutions.',
                  image: 'https://images.pexels.com/photos/6590916/pexels-photo-6590916.jpeg'
                },
                {
                  title: 'Gourmet Pantry',
                  description: 'Curated selection of premium dry fruits, imported chocolates, and dairy essentials.',
                  image: 'https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg'
                },
                {
                  title: 'Event Catering',
                  description: 'Fresh juice counters and fruit displays for weddings, parties, and corporate events.',
                  image: 'https://images.pexels.com/photos/5946081/pexels-photo-5946081.jpeg'
                }
              ].map((offering, index) => (
                <motion.div
                  key={offering.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="premium-card rounded-2xl overflow-hidden bg-white"
                >
                  <div className="img-hover-container aspect-[4/3]">
                    <img
                      src={offering.image}
                      alt={offering.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-[#0A2E22] mb-2">{offering.title}</h3>
                    <p className="text-sm text-[#0A2E22]/60">{offering.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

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
                Ready to Experience Da Fruito?
              </h2>
              <p className="text-[#FDFBF7]/80 mb-8">
                Visit us at our Surajmal Vihar or Rohini location, or order online for delivery.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0A2E22] px-8 py-4 rounded-full font-medium hover:bg-[#C5A059] transition-colors"
                  data-testid="about-menu-cta"
                >
                  Explore Our Menu <ArrowRight size={20} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#FDFBF7] text-[#FDFBF7] px-8 py-4 rounded-full font-medium hover:bg-[#FDFBF7] hover:text-[#0F5A43] transition-colors"
                >
                  Find Our Stores
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AboutPage;
