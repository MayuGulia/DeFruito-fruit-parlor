import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Leaf, Truck, CheckCircle, ArrowRight, MapPin, Phone, WhatsappLogo, InstagramLogo } from '@phosphor-icons/react';
import SEOHead from '../components/SEOHead';

const HomePage = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const menuCategories = [
    {
      title: 'The Juice Lab',
      tagline: 'Cold-pressed. Sun-ripened. Bursting with life.',
      description: 'Pure fruit, zero compromise. Our cold-pressed juices are crafted fresh every day.',
      bestsellers: 'Orange Juice, Mix Fruit Juice, Seasonal Specials',
      image: 'https://images.pexels.com/photos/33789253/pexels-photo-33789253.jpeg',
      link: '/menu#juice-lab',
      size: 'large'
    },
    {
      title: 'Thick Shake Gallery',
      tagline: 'Indulgently thick. Outrageously delicious.',
      description: 'Creamy, loaded, and made with real fruit and premium ingredients.',
      bestsellers: 'Strawberry Stunning, KitKat Kite, Snickers Sting',
      image: 'https://images.pexels.com/photos/3727250/pexels-photo-3727250.jpeg',
      link: '/menu#thick-shakes',
      size: 'small'
    },
    {
      title: 'The Coffee Cloud',
      tagline: 'Artisanal coffee, reimagined with a tropical twist.',
      description: 'Meet our showstopper — the Coconut Cloud Coffee.',
      bestsellers: 'Coconut Cloud Coffee, Cold Brew',
      image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
      link: '/menu#coffee-cloud',
      size: 'small'
    },
    {
      title: 'Kulfi & Creamery',
      tagline: 'Traditional flavours. Premium craft.',
      description: 'Slow-frozen, handcrafted kulfis made with the finest ingredients.',
      bestsellers: 'Fruit Kulfi, Mango Ice Cream, Assorted Fruit Bowls',
      image: 'https://images.pexels.com/photos/30569262/pexels-photo-30569262.jpeg',
      link: '/menu#kulfi-creamery',
      size: 'large'
    }
  ];

  const reviews = [
    {
      text: "The freshest juices I've had in East Delhi. The Strawberry Stunning shake is absolutely unreal. Will definitely be back!",
      author: "Verified Customer",
      location: "Surajmal Vihar"
    },
    {
      text: "Ordered a custom fruit hamper for my sister's wedding — it was gorgeous! The packaging was premium, the fruits were fresh.",
      author: "Verified Customer", 
      location: "Laxmi Nagar"
    },
    {
      text: "The Coconut Cloud Coffee is unlike anything else in Delhi. Pure vibe. Clean store, friendly staff, and genuinely the best quality.",
      author: "Verified Customer",
      location: "Vivek Vihar"
    }
  ];

  const giftingOptions = [
    {
      title: 'Bespoke Fruit Baskets',
      tagline: 'Handpicked. Handcrafted. Heartfelt.',
      description: 'Our signature fruit baskets are more than a gift — they\'re a statement.',
      image: 'https://images.pexels.com/photos/6590916/pexels-photo-6590916.jpeg'
    },
    {
      title: 'Wedding & Festive Hampers',
      tagline: 'Make every celebration unforgettable.',
      description: 'From Diwali gift boxes to shaadi season platters.',
      image: 'https://images.pexels.com/photos/5946081/pexels-photo-5946081.jpeg'
    },
    {
      title: 'Corporate Gifting',
      tagline: 'A premium touch for every professional occasion.',
      description: 'Impress clients and teams alike with our curated corporate hampers.',
      image: 'https://images.pexels.com/photos/6479568/pexels-photo-6479568.jpeg'
    }
  ];

  return (
    <>
      <SEOHead
        title="Da Fruito | Best Juice Bar & Fruit Parlor in East Delhi"
        description="Da Fruito is East Delhi's premium fruit parlor offering fresh juices, artisanal shakes, gourmet kulfis, and luxury gifting hampers. Order on Swiggy or visit us in Surajmal Vihar."
        canonical="https://www.dafruito.in/"
      />

      {/* Schema Markup */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["FoodEstablishment", "LocalBusiness"],
          "name": "Da Fruito",
          "description": "Premium fruit parlor and juice bar in East Delhi offering fresh juices, artisanal shakes, gourmet kulfis, dry fruits, and luxury gifting hampers.",
          "url": "https://www.dafruito.in",
          "telephone": "+91-9999571158",
          "image": "https://images.pexels.com/photos/17146376/pexels-photo-17146376.jpeg",
          "priceRange": "₹₹",
          "servesCuisine": ["Juices", "Desserts", "Coffee", "Fruit"],
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "B8, DDA Market, East Surajmal Vihar",
            "addressLocality": "Delhi",
            "postalCode": "110092",
            "addressCountry": "IN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "28.6600",
            "longitude": "77.3100"
          },
          "openingHours": "Mo-Su 10:00-23:00",
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "58"
          },
          "sameAs": [
            "https://www.instagram.com/da.fruito",
            "https://www.swiggy.com/city/delhi/da-fruito-shahdara-vivek-vihar-rest1148632"
          ]
        })
      }} />

      <div className="main-content" data-testid="home-page">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center" data-testid="hero-section">
          <div className="absolute inset-0">
            <img
              src="https://images.pexels.com/photos/17146376/pexels-photo-17146376.jpeg"
              alt="Fresh citrus juice at Da Fruito, best juice bar in East Delhi"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 hero-overlay" />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-32">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FDFBF7] leading-tight mb-6"
                style={{ fontFamily: 'Playfair Display, serif' }}
                data-testid="hero-h1"
              >
                Nature's Finest, Artfully Served.
              </h1>
              <p className="text-lg md:text-xl text-[#FDFBF7]/90 mb-8 leading-relaxed">
                East Delhi's most-loved fruit parlor. Farm-to-sip juices, creamy kulfis, handcrafted shakes, and curated gifting — all under one roof in Surajmal Vihar.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <a
                  href="https://www.swiggy.com/city/delhi/da-fruito-shahdara-vivek-vihar-rest1148632"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#D4AF37] text-[#0A2E22] px-8 py-4 rounded-full text-base font-medium hover:bg-[#C5A059] transition-all hover:-translate-y-1 text-center"
                  data-testid="hero-cta-swiggy"
                >
                  Order Now on Swiggy
                </a>
                <Link
                  to="/menu"
                  className="border-2 border-[#FDFBF7] text-[#FDFBF7] px-8 py-4 rounded-full text-base font-medium hover:bg-[#FDFBF7] hover:text-[#0A3B2C] transition-all text-center"
                  data-testid="hero-cta-menu"
                >
                  Explore Our Menu
                </Link>
                <a
                  href="https://wa.me/919999571158?text=Hi%20Da%20Fruito!%20I'm%20interested%20in%20your%20gifting%20options."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-[#FDFBF7]/50 text-[#FDFBF7] px-8 py-4 rounded-full text-base font-medium hover:border-[#25D366] hover:bg-[#25D366] transition-all text-center hidden md:block"
                  data-testid="hero-cta-whatsapp"
                >
                  Enquire for Gifting
                </a>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3" data-testid="trust-badges">
                <div className="trust-badge px-4 py-2 rounded-full flex items-center gap-2">
                  <Star size={18} weight="fill" className="text-[#D4AF37]" />
                  <span className="text-sm text-[#0A2E22]">4.9/5 on Justdial</span>
                </div>
                <div className="trust-badge px-4 py-2 rounded-full flex items-center gap-2">
                  <CheckCircle size={18} weight="fill" className="text-[#0F5A43]" />
                  <span className="text-sm text-[#0A2E22]">58+ Happy Customers</span>
                </div>
                <div className="trust-badge px-4 py-2 rounded-full flex items-center gap-2">
                  <Truck size={18} weight="fill" className="text-[#0F5A43]" />
                  <span className="text-sm text-[#0A2E22]">Delivering Across East Delhi</span>
                </div>
                <div className="trust-badge px-4 py-2 rounded-full flex items-center gap-2">
                  <Leaf size={18} weight="fill" className="text-[#0F5A43]" />
                  <span className="text-sm text-[#0A2E22]">100% Fresh Fruit</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-20 md:py-32 bg-[#FDFBF7]" data-testid="story-section">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="gold-line mb-6" />
                <h2 
                  className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0A2E22] mb-6"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  East Delhi's Sweetest Corner.
                </h2>
                <div className="space-y-4 text-[#0A2E22]/70 leading-relaxed">
                  <p>
                    Da Fruito was born from a simple belief: that fresh fruit, served beautifully, can be an everyday luxury. Nestled in the heart of Surajmal Vihar, we set out to build something East Delhi had never seen before — a destination where handpicked seasonal fruit meets artisanal craft.
                  </p>
                  <p>
                    From our signature farm-to-sip juices to our cloud-soft Coconut Coffee and our curated gifting hampers, every offering at Da Fruito is designed to delight. We don't just serve drinks — we create moments.
                  </p>
                  <p>
                    Rated 4.9/5 by our community, we are proud to be the go-to destination for freshness, indulgence, and celebration in East Delhi.
                  </p>
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-[#0F5A43] font-medium mt-6 hover:gap-3 transition-all"
                  data-testid="story-read-more"
                >
                  Read Our Story <ArrowRight size={20} />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="img-hover-container rounded-3xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1758346970863-003d4f2491cf"
                    alt="Da Fruito premium juice bar interior"
                    className="w-full h-[400px] lg:h-[500px] object-cover"
                  />
                </div>
                {/* Stats overlay */}
                <div className="absolute -bottom-8 left-8 right-8 bg-white rounded-2xl p-6 shadow-lg grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl md:text-3xl font-semibold text-[#0F5A43]" style={{ fontFamily: 'Playfair Display, serif' }}>4.9★</div>
                    <div className="text-xs text-[#0A2E22]/60 mt-1">Community Rating</div>
                  </div>
                  <div className="text-center border-x border-[#0F5A43]/10">
                    <div className="text-2xl md:text-3xl font-semibold text-[#0F5A43]" style={{ fontFamily: 'Playfair Display, serif' }}>58+</div>
                    <div className="text-xs text-[#0A2E22]/60 mt-1">Verified Reviews</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl md:text-3xl font-semibold text-[#0F5A43]" style={{ fontFamily: 'Playfair Display, serif' }}>2</div>
                    <div className="text-xs text-[#0A2E22]/60 mt-1">Locations</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Signature Categories Section */}
        <section className="py-20 md:py-32 bg-white" data-testid="categories-section">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="gold-line mx-auto mb-6" />
              <h2 
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0A2E22] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Crafted for Every Craving.
              </h2>
              <p className="text-[#0A2E22]/70 text-lg max-w-xl mx-auto">
                From the orchard to your hands — explore our signature collections.
              </p>
            </motion.div>

            <motion.div 
              variants={stagger}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="bento-grid"
            >
              {menuCategories.map((category, index) => (
                <motion.div
                  key={category.title}
                  variants={fadeInUp}
                  className={`premium-card rounded-3xl overflow-hidden ${
                    category.size === 'large' ? 'bento-large' : 'bento-small'
                  }`}
                  data-testid={`category-card-${index}`}
                >
                  <Link to={category.link} className="block relative group">
                    <div className="img-hover-container aspect-[4/3] md:aspect-[3/2]">
                      <img
                        src={category.image}
                        alt={`${category.title} at Da Fruito, premium juice bar East Delhi`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A2E22]/90 via-[#0A2E22]/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                      <h3 className="text-xl md:text-2xl font-semibold text-[#FDFBF7] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {category.title}
                      </h3>
                      <p className="text-[#D4AF37] text-sm font-medium mb-2">{category.tagline}</p>
                      <p className="text-[#FDFBF7]/70 text-sm mb-3 line-clamp-2">{category.description}</p>
                      <p className="text-[#FDFBF7]/50 text-xs">Bestsellers: {category.bestsellers}</p>
                      <div className="flex items-center gap-2 text-[#D4AF37] text-sm font-medium mt-4 group-hover:gap-3 transition-all">
                        Explore <ArrowRight size={16} />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Gifting Boutique Section */}
        <section className="gifting-section py-20 md:py-32" data-testid="gifting-section">
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="w-16 h-[2px] bg-[#D4AF37] mx-auto mb-6" />
              <h2 
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FDFBF7] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Gift the Taste of Luxury.
              </h2>
              <p className="text-[#FDFBF7]/70 text-lg max-w-2xl mx-auto">
                Bespoke fruit hampers, festive gifting, and wedding platters — curated with love, presented with elegance.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {giftingOptions.map((option, index) => (
                <motion.div
                  key={option.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#FDFBF7]/5 backdrop-blur-sm rounded-3xl overflow-hidden border border-[#FDFBF7]/10 group"
                  data-testid={`gifting-card-${index}`}
                >
                  <div className="img-hover-container aspect-[4/3]">
                    <img
                      src={option.image}
                      alt={`${option.title} from Da Fruito, premium gifting Delhi`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-[#FDFBF7] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {option.title}
                    </h3>
                    <p className="text-[#D4AF37] text-sm font-medium mb-2">{option.tagline}</p>
                    <p className="text-[#FDFBF7]/60 text-sm">{option.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="https://wa.me/919999571158?text=Hi%20Da%20Fruito!%20I%20would%20like%20to%20enquire%20about%20custom%20gifting%20options."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0A2E22] px-8 py-4 rounded-full font-medium hover:bg-[#C5A059] transition-colors"
                data-testid="gifting-whatsapp-cta"
              >
                <WhatsappLogo size={20} weight="fill" />
                Enquire for Custom Gifting
              </a>
              <a
                href="tel:+919999571158"
                className="inline-flex items-center justify-center gap-2 border-2 border-[#FDFBF7] text-[#FDFBF7] px-8 py-4 rounded-full font-medium hover:bg-[#FDFBF7] hover:text-[#0A3B2C] transition-colors"
                data-testid="gifting-call-cta"
              >
                <Phone size={20} weight="fill" />
                Call to Place Your Order
              </a>
            </div>
          </div>
        </section>

        {/* Gourmet Pantry Section */}
        <section className="py-20 md:py-32 bg-white" data-testid="pantry-section">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="gold-line mb-6" />
                <h2 
                  className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0A2E22] mb-4"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Stock Your Home with Nature's Finest.
                </h2>
                <p className="text-[#0A2E22]/70 mb-8">
                  Premium dry fruits, imported confectionery, and bottled essentials — curated for those who refuse to compromise on quality.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2" />
                    <div>
                      <h4 className="font-medium text-[#0A2E22]">Premium Dry Fruits</h4>
                      <p className="text-sm text-[#0A2E22]/60">Handpicked almonds, cashews, pistachios, and imported varieties</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2" />
                    <div>
                      <h4 className="font-medium text-[#0A2E22]">Imported Chocolates</h4>
                      <p className="text-sm text-[#0A2E22]/60">Artisanal and imported confectionery for gifting and indulgence</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2" />
                    <div>
                      <h4 className="font-medium text-[#0A2E22]">Bottled Milk & Dairy</h4>
                      <p className="text-sm text-[#0A2E22]/60">Premium quality bottled milk and dairy essentials</p>
                    </div>
                  </div>
                </div>
                <Link
                  to="/menu#pantry"
                  className="inline-flex items-center gap-2 bg-[#0F5A43] text-[#FDFBF7] px-6 py-3 rounded-full font-medium hover:bg-[#157A5B] transition-colors"
                  data-testid="pantry-cta"
                >
                  Browse the Pantry <ArrowRight size={18} />
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="img-hover-container rounded-2xl overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg"
                    alt="Premium dry fruits at Da Fruito"
                    className="w-full h-48 md:h-64 object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="img-hover-container rounded-2xl overflow-hidden mt-8">
                  <img
                    src="https://images.pexels.com/photos/65882/chocolate-dark-coffee-confiserie-65882.jpeg"
                    alt="Imported chocolates at Da Fruito"
                    className="w-full h-48 md:h-64 object-cover"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Social Proof Section */}
        <section className="py-20 md:py-32 bg-[#FDFBF7]" data-testid="reviews-section">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="gold-line mx-auto mb-6" />
              <h2 
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0A2E22] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                East Delhi's Favourite, 4.9 Stars and Counting.
              </h2>
              <div className="flex items-center justify-center gap-2 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={28} weight="fill" className="text-[#D4AF37]" />
                ))}
              </div>
              <p className="text-[#0A2E22]/70">
                Based on 58+ verified reviews on Justdial
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {reviews.map((review, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="review-card"
                  data-testid={`review-card-${index}`}
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} weight="fill" className="text-[#D4AF37]" />
                    ))}
                  </div>
                  <p className="text-[#0A2E22]/80 mb-6 leading-relaxed">"{review.text}"</p>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-medium text-[#0A2E22]">{review.author}</span>
                    <span className="text-[#0A2E22]/40">·</span>
                    <span className="text-[#0A2E22]/60">{review.location}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Instagram Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 text-center"
            >
              <p className="text-[#0A2E22]/60 mb-4">We're on Instagram — Follow the Freshness</p>
              <a
                href="https://www.instagram.com/da.fruito"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
                data-testid="instagram-cta"
              >
                <InstagramLogo size={20} weight="fill" />
                @da.fruito
              </a>
            </motion.div>
          </div>
        </section>

        {/* Locations Section */}
        <section className="py-20 md:py-32 bg-white" data-testid="locations-section">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="gold-line mx-auto mb-6" />
              <h2 
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0A2E22] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Find Your Nearest Da Fruito.
              </h2>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Surajmal Vihar */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="premium-card rounded-3xl overflow-hidden bg-[#FDFBF7]"
                data-testid="location-surajmal"
              >
                <div className="map-container h-48">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.5!2d77.31!3d28.66!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM5JzM2LjAiTiA3N8KwMTgnMzYuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Da Fruito Surajmal Vihar Location"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                    Main Store
                  </div>
                  <h3 className="text-xl font-semibold text-[#0A2E22] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Da Fruito — Surajmal Vihar
                  </h3>
                  <div className="space-y-2 text-sm text-[#0A2E22]/70 mb-6">
                    <div className="flex items-start gap-2">
                      <MapPin size={16} className="text-[#0F5A43] mt-0.5 flex-shrink-0" />
                      <span>B8, DDA Market, East Surajmal Vihar, Delhi – 110092</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={16} className="text-[#0F5A43]" />
                      <a href="tel:+919999571158" className="hover:text-[#0F5A43]">+91 9999571158</a>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <a
                      href="https://maps.google.com/?q=B8,+DDA+Market,+East+Surajmal+Vihar,+Delhi+110092"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center border border-[#0F5A43] text-[#0F5A43] px-4 py-2.5 rounded-full text-sm font-medium hover:bg-[#0F5A43] hover:text-[#FDFBF7] transition-colors"
                    >
                      Get Directions
                    </a>
                    <a
                      href="https://www.swiggy.com/city/delhi/da-fruito-shahdara-vivek-vihar-rest1148632"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center bg-[#0F5A43] text-[#FDFBF7] px-4 py-2.5 rounded-full text-sm font-medium hover:bg-[#157A5B] transition-colors"
                    >
                      Order Online
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Rohini */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="premium-card rounded-3xl overflow-hidden bg-[#FDFBF7]"
                data-testid="location-rohini"
              >
                <div className="map-container h-48">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.5!2d77.12!3d28.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQzJzEyLjAiTiA3N8KwMDcnMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Da Fruito Rohini Location"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-[#0F5A43]/60 text-xs font-semibold uppercase tracking-wider mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#0F5A43]/60" />
                    Branch
                  </div>
                  <h3 className="text-xl font-semibold text-[#0A2E22] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Da Fruito — Rohini
                  </h3>
                  <div className="space-y-2 text-sm text-[#0A2E22]/70 mb-6">
                    <div className="flex items-start gap-2">
                      <MapPin size={16} className="text-[#0F5A43] mt-0.5 flex-shrink-0" />
                      <span>Shop No. 21, Garg Trade Center, Rohini Sector-11, Delhi</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={16} className="text-[#0F5A43]" />
                      <a href="tel:+919999571158" className="hover:text-[#0F5A43]">+91 9999571158</a>
                    </div>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Shop+No.+21,+Garg+Trade+Center,+Rohini+Sector-11,+Delhi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center border border-[#0F5A43] text-[#0F5A43] px-4 py-2.5 rounded-full text-sm font-medium hover:bg-[#0F5A43] hover:text-[#FDFBF7] transition-colors"
                  >
                    Get Directions
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;
