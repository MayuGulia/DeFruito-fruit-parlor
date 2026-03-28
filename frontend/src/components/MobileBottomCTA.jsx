import { ShoppingBag, WhatsappLogo } from '@phosphor-icons/react';

const MobileBottomCTA = () => {
  return (
    <div
      className="fixed bottom-0 left-0 w-full z-50 bg-[#0F5A43] flex items-center gap-3 p-4 rounded-t-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.2)] lg:hidden"
      data-testid="mobile-bottom-cta"
    >
      <a
        href="https://wa.me/919999571158?text=Hi%20Da%20Fruito!%20I%20would%20like%20to%20enquire%20about%20your%20products."
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-medium text-sm hover:bg-[#22c55e] transition-colors whatsapp-pulse"
        data-testid="mobile-whatsapp-cta"
      >
        <WhatsappLogo size={20} weight="fill" />
        <span>WhatsApp</span>
      </a>
      <a
        href="https://www.swiggy.com/city/delhi/da-fruito-shahdara-vivek-vihar-rest1148632"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0A2E22] py-3 rounded-xl font-medium text-sm hover:bg-[#C5A059] transition-colors"
        data-testid="mobile-swiggy-cta"
      >
        <ShoppingBag size={20} weight="fill" />
        <span>Order Now</span>
      </a>
    </div>
  );
};

export default MobileBottomCTA;
