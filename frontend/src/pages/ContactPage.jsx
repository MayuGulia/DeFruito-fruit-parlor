import { motion } from 'framer-motion';
import { Phone, WhatsappLogo, MapPin, Clock, EnvelopeSimple, InstagramLogo } from '@phosphor-icons/react';
import SEOHead from '../components/SEOHead';

const ContactPage = () => {
  const locations = [
    {
      name: 'Surajmal Vihar (Main Store)',
      address: 'B8, DDA Market, East Surajmal Vihar, Delhi – 110092',
      landmark: 'Near Shikshak Sadan, Laxmi Nagar',
      phone: '+91 9999571158',
      timings: '10:00 AM – 11:00 PM, All Days',
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.5!2d77.31!3d28.66!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM5JzM2LjAiTiA3N8KwMTgnMzYuMCJF!5e0!3m2!1sen!2sin!4v1234567890',
      directionsUrl: 'https://maps.google.com/?q=B8,+DDA+Market,+East+Surajmal+Vihar,+Delhi+110092',
      isMain: true
    },
    {
      name: 'Rohini Branch',
      address: 'Shop No. 21, Garg Trade Center, Rohini Sector-11, Delhi',
      phone: '+91 9999571158',
      timings: '10:00 AM – 11:00 PM, All Days',
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.5!2d77.12!3d28.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQzJzEyLjAiTiA3N8KwMDcnMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890',
      directionsUrl: 'https://maps.google.com/?q=Shop+No.+21,+Garg+Trade+Center,+Rohini+Sector-11,+Delhi',
      isMain: false
    }
  ];

  return (
    <>
      <SEOHead
        title="Contact Da Fruito | Visit Us in Surajmal Vihar & Rohini, Delhi"
        description="Find Da Fruito at B8, DDA Market, Surajmal Vihar, Delhi or Rohini Sector-11. Call +91 9999571158 or WhatsApp for gifting enquiries."
        canonical="https://www.dafruito.in/contact"
      />

      <div className="main-content pt-20" data-testid="contact-page">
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
                data-testid="contact-h1"
              >
                Come Visit. We're Easy to Find.
              </h1>
              <p className="text-[#FDFBF7]/80 text-lg max-w-xl mx-auto">
                Two locations in Delhi — Surajmal Vihar and Rohini. Walk in, call, or WhatsApp us anytime.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Quick Contact Buttons */}
        <section className="py-12 bg-[#FDFBF7] border-b border-[#0F5A43]/10" data-testid="quick-contact">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+919999571158"
                className="inline-flex items-center gap-2 bg-[#0F5A43] text-[#FDFBF7] px-6 py-3 rounded-full font-medium hover:bg-[#157A5B] transition-colors"
                data-testid="contact-call-btn"
              >
                <Phone size={20} weight="fill" />
                Call: +91 9999571158
              </a>
              <a
                href="https://wa.me/919999571158?text=Hi%20Da%20Fruito!"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full font-medium hover:bg-[#22c55e] transition-colors"
                data-testid="contact-whatsapp-btn"
              >
                <WhatsappLogo size={20} weight="fill" />
                WhatsApp Us
              </a>
              <a
                href="https://www.instagram.com/da.fruito"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
                data-testid="contact-instagram-btn"
              >
                <InstagramLogo size={20} weight="fill" />
                @da.fruito
              </a>
              <a
                href="https://www.swiggy.com/city/delhi/da-fruito-shahdara-vivek-vihar-rest1148632"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0A2E22] px-6 py-3 rounded-full font-medium hover:bg-[#C5A059] transition-colors"
                data-testid="contact-swiggy-btn"
              >
                Order on Swiggy
              </a>
            </div>
          </div>
        </section>

        {/* Locations */}
        <section className="py-20 md:py-28 bg-[#FDFBF7]" data-testid="locations-section">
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
                Our Locations
              </h2>
            </motion.div>

            <div className="space-y-12">
              {locations.map((location, index) => (
                <motion.div
                  key={location.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg"
                  data-testid={`location-card-${index}`}
                >
                  <div className="grid lg:grid-cols-2">
                    {/* Map */}
                    <div className="h-64 lg:h-auto min-h-[300px]">
                      <iframe
                        src={location.mapEmbed}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={`${location.name} Map`}
                        className="w-full h-full"
                      />
                    </div>

                    {/* Details */}
                    <div className="p-8 lg:p-10">
                      <div className="flex items-center gap-3 mb-4">
                        {location.isMain && (
                          <span className="bg-[#D4AF37]/20 text-[#C5A059] text-xs font-semibold px-3 py-1 rounded-full">
                            Main Store
                          </span>
                        )}
                      </div>
                      <h3 
                        className="text-2xl font-semibold text-[#0A2E22] mb-6"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                      >
                        {location.name}
                      </h3>

                      <div className="space-y-4 mb-8">
                        <div className="flex items-start gap-3">
                          <MapPin size={20} className="text-[#0F5A43] mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-[#0A2E22]">{location.address}</p>
                            {location.landmark && (
                              <p className="text-sm text-[#0A2E22]/60">{location.landmark}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone size={20} className="text-[#0F5A43] flex-shrink-0" />
                          <a 
                            href={`tel:${location.phone.replace(/\s/g, '')}`}
                            className="text-[#0A2E22] hover:text-[#0F5A43] transition-colors"
                          >
                            {location.phone}
                          </a>
                        </div>
                        <div className="flex items-center gap-3">
                          <Clock size={20} className="text-[#0F5A43] flex-shrink-0" />
                          <span className="text-[#0A2E22]">{location.timings}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <a
                          href={location.directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-[#0F5A43] text-[#0F5A43] px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#0F5A43] hover:text-[#FDFBF7] transition-colors"
                        >
                          <MapPin size={18} />
                          Get Directions
                        </a>
                        <a
                          href={`tel:${location.phone.replace(/\s/g, '')}`}
                          className="inline-flex items-center gap-2 bg-[#0F5A43] text-[#FDFBF7] px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#157A5B] transition-colors"
                        >
                          <Phone size={18} weight="fill" />
                          Call Now
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-20 md:py-28 bg-white" data-testid="contact-info-section">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-[#FDFBF7] p-8 rounded-2xl text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#0F5A43]/10 flex items-center justify-center mx-auto mb-4">
                  <Phone size={28} className="text-[#0F5A43]" />
                </div>
                <h3 className="font-semibold text-[#0A2E22] mb-2">Call Us</h3>
                <a 
                  href="tel:+919999571158"
                  className="text-[#0F5A43] font-medium hover:underline"
                >
                  +91 9999571158
                </a>
                <p className="text-sm text-[#0A2E22]/60 mt-2">10 AM - 11 PM, All Days</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-[#FDFBF7] p-8 rounded-2xl text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#25D366]/10 flex items-center justify-center mx-auto mb-4">
                  <WhatsappLogo size={28} className="text-[#25D366]" />
                </div>
                <h3 className="font-semibold text-[#0A2E22] mb-2">WhatsApp</h3>
                <a 
                  href="https://wa.me/919999571158"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] font-medium hover:underline"
                >
                  +91 9999571158
                </a>
                <p className="text-sm text-[#0A2E22]/60 mt-2">Quick responses guaranteed</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-[#FDFBF7] p-8 rounded-2xl text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#833AB4]/20 via-[#FD1D1D]/20 to-[#F77737]/20 flex items-center justify-center mx-auto mb-4">
                  <InstagramLogo size={28} className="text-[#E1306C]" />
                </div>
                <h3 className="font-semibold text-[#0A2E22] mb-2">Instagram</h3>
                <a 
                  href="https://www.instagram.com/da.fruito"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E1306C] font-medium hover:underline"
                >
                  @da.fruito
                </a>
                <p className="text-sm text-[#0A2E22]/60 mt-2">Follow for updates</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Delivery Area Info */}
        <section className="py-20 md:py-28 bg-[#0F5A43]" data-testid="delivery-section">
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
                Delivering Across East Delhi
              </h2>
              <p className="text-[#FDFBF7]/80 mb-6">
                We deliver via Swiggy to Surajmal Vihar, Laxmi Nagar, Vivek Vihar, Preet Vihar, Anand Vihar, and surrounding areas.
              </p>
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                {['Surajmal Vihar', 'Laxmi Nagar', 'Vivek Vihar', 'Preet Vihar', 'Anand Vihar', 'Rohini'].map((area) => (
                  <span 
                    key={area}
                    className="bg-[#FDFBF7]/10 text-[#FDFBF7] px-4 py-2 rounded-full text-sm"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <a
                href="https://www.swiggy.com/city/delhi/da-fruito-shahdara-vivek-vihar-rest1148632"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0A2E22] px-8 py-4 rounded-full font-medium hover:bg-[#C5A059] transition-colors"
                data-testid="contact-order-cta"
              >
                Order Now on Swiggy
              </a>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ContactPage;
