import { useState } from 'react';
import { motion } from 'framer-motion';
import { WhatsappLogo, Phone, Gift, Heart, Briefcase, CalendarBlank } from '@phosphor-icons/react';
import SEOHead from '../components/SEOHead';

const GiftingPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    occasion: '',
    date: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Hi Da Fruito! I would like to enquire about custom gifting.

Name: ${formData.name}
Phone: ${formData.phone}
Occasion: ${formData.occasion}
Date Needed: ${formData.date}
Message: ${formData.message}`;

    const whatsappUrl = `https://wa.me/919999571158?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const giftingCategories = [
    {
      icon: Gift,
      title: 'Bespoke Fruit Baskets',
      tagline: 'Handpicked. Handcrafted. Heartfelt.',
      description: 'Our signature fruit baskets are more than a gift — they\'re a statement. Filled with seasonal, premium-quality fruits and presented in our signature packaging, these baskets are perfect for any occasion.',
      image: 'https://images.pexels.com/photos/6590916/pexels-photo-6590916.jpeg',
      features: ['Seasonal premium fruits', 'Signature packaging', 'Custom arrangements', 'Same-day delivery available']
    },
    {
      icon: Heart,
      title: 'Wedding & Festive Hampers',
      tagline: 'Make every celebration unforgettable.',
      description: 'From Diwali gift boxes to shaadi season platters, our festive hampers combine imported dry fruits, artisanal chocolates, and fresh fruit in a presentation that speaks for itself.',
      image: 'https://images.pexels.com/photos/5946081/pexels-photo-5946081.jpeg',
      features: ['Wedding platters', 'Diwali boxes', 'Rakhi hampers', 'Anniversary specials']
    },
    {
      icon: Briefcase,
      title: 'Corporate Gifting',
      tagline: 'A premium touch for every professional occasion.',
      description: 'Impress clients and teams alike with our curated corporate hampers. Fresh, premium, and elegantly presented — the gift that reflects your brand\'s values.',
      image: 'https://images.pexels.com/photos/6479568/pexels-photo-6479568.jpeg',
      features: ['Bulk orders welcome', 'Custom branding available', 'Tax invoices provided', 'Pan-Delhi delivery']
    }
  ];

  const occasions = [
    'Wedding',
    'Diwali',
    'Corporate Event',
    'Birthday',
    'Anniversary',
    'Housewarming',
    'Get Well Soon',
    'Other'
  ];

  return (
    <>
      <SEOHead
        title="Fruit Gift Baskets & Hampers Delhi | Da Fruito Gifting Boutique"
        description="Order premium fruit gift baskets, wedding hampers, and festive gifting from Da Fruito — East Delhi's finest gifting boutique. WhatsApp: +91 9999571158."
        canonical="https://www.dafruito.in/gifting"
      />

      <div className="main-content pt-20" data-testid="gifting-page">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 gifting-section">
          <div className="absolute inset-0 opacity-30">
            <img
              src="https://images.pexels.com/photos/6590916/pexels-photo-6590916.jpeg"
              alt="Premium fruit gift baskets"
              className="w-full h-full object-cover"
            />
          </div>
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
                data-testid="gifting-h1"
              >
                Bespoke Gifting for Every Occasion.
              </h1>
              <p className="text-[#FDFBF7]/80 text-lg max-w-2xl mx-auto mb-8">
                Curated fruit hampers, festive gifting, and corporate presents — handcrafted with love, delivered with elegance.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href="https://wa.me/919999571158?text=Hi%20Da%20Fruito!%20I%20would%20like%20to%20enquire%20about%20your%20gifting%20options."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0A2E22] px-8 py-4 rounded-full font-medium hover:bg-[#C5A059] transition-colors"
                  data-testid="gifting-hero-whatsapp"
                >
                  <WhatsappLogo size={20} weight="fill" />
                  WhatsApp for Custom Gifting
                </a>
                <a
                  href="tel:+919999571158"
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#FDFBF7] text-[#FDFBF7] px-8 py-4 rounded-full font-medium hover:bg-[#FDFBF7] hover:text-[#0A3B2C] transition-colors"
                  data-testid="gifting-hero-call"
                >
                  <Phone size={20} weight="fill" />
                  Call: +91 9999571158
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Gifting Categories */}
        <section className="py-20 md:py-28 bg-[#FDFBF7]" data-testid="gifting-categories">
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
                Our Gifting Collections
              </h2>
              <p className="text-[#0A2E22]/70 max-w-xl mx-auto">
                From intimate gatherings to grand celebrations, we have the perfect gift for every moment.
              </p>
            </motion.div>

            <div className="space-y-20">
              {giftingCategories.map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                  data-testid={`gifting-category-${index}`}
                >
                  <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="img-hover-container rounded-3xl overflow-hidden shadow-xl">
                      <img
                        src={category.image}
                        alt={`${category.title} from Da Fruito, premium gifting Delhi`}
                        className="w-full h-[300px] md:h-[400px] object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-[#0F5A43]/10 flex items-center justify-center">
                        <category.icon size={24} className="text-[#0F5A43]" />
                      </div>
                      <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-wider">
                        {category.tagline}
                      </span>
                    </div>
                    <h3 
                      className="text-2xl sm:text-3xl font-semibold text-[#0A2E22] mb-4"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      {category.title}
                    </h3>
                    <p className="text-[#0A2E22]/70 mb-6">{category.description}</p>
                    <ul className="grid grid-cols-2 gap-3 mb-6">
                      {category.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-[#0A2E22]/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="https://wa.me/919999571158?text=Hi%20Da%20Fruito!%20I%20would%20like%20to%20enquire%20about%20your%20gifting%20options."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#0F5A43] text-[#FDFBF7] px-6 py-3 rounded-full font-medium hover:bg-[#157A5B] transition-colors"
                    >
                      <WhatsappLogo size={18} weight="fill" />
                      Enquire Now
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Enquiry Form Section */}
        <section className="py-20 md:py-28 bg-white" data-testid="enquiry-form-section">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="gold-line mb-6" />
                <h2 
                  className="text-3xl sm:text-4xl font-semibold text-[#0A2E22] mb-4"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Custom Gifting Enquiry
                </h2>
                <p className="text-[#0A2E22]/70 mb-8">
                  Tell us about your gifting needs and we'll create something special just for you. Fill out the form below and we'll get back to you on WhatsApp.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5" data-testid="gifting-enquiry-form">
                  <div>
                    <label className="block text-sm font-medium text-[#0A2E22] mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-[#0F5A43]/20 focus:border-[#0F5A43] focus:ring-2 focus:ring-[#0F5A43]/10 outline-none transition-all bg-[#FDFBF7]"
                      placeholder="Enter your name"
                      data-testid="form-name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0A2E22] mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-[#0F5A43]/20 focus:border-[#0F5A43] focus:ring-2 focus:ring-[#0F5A43]/10 outline-none transition-all bg-[#FDFBF7]"
                      placeholder="+91 XXXXX XXXXX"
                      data-testid="form-phone"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0A2E22] mb-2">Occasion</label>
                    <select
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-[#0F5A43]/20 focus:border-[#0F5A43] focus:ring-2 focus:ring-[#0F5A43]/10 outline-none transition-all bg-[#FDFBF7]"
                      data-testid="form-occasion"
                    >
                      <option value="">Select an occasion</option>
                      {occasions.map((occasion) => (
                        <option key={occasion} value={occasion}>{occasion}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0A2E22] mb-2">Date Needed</label>
                    <div className="relative">
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-[#0F5A43]/20 focus:border-[#0F5A43] focus:ring-2 focus:ring-[#0F5A43]/10 outline-none transition-all bg-[#FDFBF7]"
                        data-testid="form-date"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0A2E22] mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-[#0F5A43]/20 focus:border-[#0F5A43] focus:ring-2 focus:ring-[#0F5A43]/10 outline-none transition-all bg-[#FDFBF7] resize-none"
                      placeholder="Tell us about your gifting requirements..."
                      data-testid="form-message"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#0F5A43] text-[#FDFBF7] px-6 py-4 rounded-xl font-medium hover:bg-[#157A5B] transition-colors"
                    data-testid="form-submit"
                  >
                    <WhatsappLogo size={20} weight="fill" />
                    Enquire for Custom Gifting
                  </button>
                </form>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="hidden lg:block"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="img-hover-container rounded-2xl overflow-hidden">
                      <img
                        src="https://images.pexels.com/photos/6590916/pexels-photo-6590916.jpeg"
                        alt="Premium fruit basket"
                        className="w-full h-48 object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="img-hover-container rounded-2xl overflow-hidden">
                      <img
                        src="https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg"
                        alt="Dry fruit hamper"
                        className="w-full h-64 object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="img-hover-container rounded-2xl overflow-hidden">
                      <img
                        src="https://images.pexels.com/photos/5946081/pexels-photo-5946081.jpeg"
                        alt="Wedding hamper"
                        className="w-full h-64 object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="img-hover-container rounded-2xl overflow-hidden">
                      <img
                        src="https://images.pexels.com/photos/6479568/pexels-photo-6479568.jpeg"
                        alt="Corporate gift"
                        className="w-full h-48 object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 md:py-28 bg-[#0A3B2C]" data-testid="why-choose-section">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 
                className="text-3xl sm:text-4xl font-semibold text-[#FDFBF7] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Why Choose Da Fruito for Gifting?
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'Premium Quality', description: 'Only the freshest, handpicked fruits and finest dry fruits' },
                { title: 'Elegant Packaging', description: 'Signature presentation that makes a lasting impression' },
                { title: 'Custom Options', description: 'Tailored to your exact requirements and budget' },
                { title: 'Quick Delivery', description: 'Same-day delivery available across East Delhi' }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-semibold text-[#D4AF37]">{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#FDFBF7] mb-2">{item.title}</h3>
                  <p className="text-[#FDFBF7]/60 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default GiftingPage;
