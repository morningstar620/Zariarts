import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Featured = () => {
  const [activeTab, setActiveTab] = useState('Lehenga');
  
  // WhatsApp phone number (format: country code + number without + or spaces)
  const whatsappNumber = '918566830212';

  const tabs = ['Lehenga', 'Gowns', 'Sarees', 'Blouses'];

  // Sample product data - you can replace with actual data
  const products = {
    Lehenga: [
      { id: 1, name: 'Royal Crimson Lehenga', image: '/Images/Work/Lehenga/lehenga1.png' },
      { id: 2, name: 'Elegant Gold Embroidered Lehenga', image: '/Images/Work/Lehenga/lehenga2.png' },
      { id: 3, name: 'Classic Maroon Bridal Lehenga', image: '/Images/Work/Lehenga/lehenga3.png' },
      { id: 4, name: 'Luxurious Red & Gold Lehenga', image: '/Images/Work/Lehenga/legenga4.png' },
      { id: 5, name: 'Regal Burgundy Designer Lehenga', image: '/Images/Work/Lehenga/lehenga5.png' },
      { id: 6, name: 'Traditional Embroidered Lehenga', image: '/Images/Work/Lehenga/lehenga6.png' },
      { id: 7, name: 'Bridal Red Zari Lehenga', image: '/Images/Work/Lehenga/lehenga7.png' },
    ],
    Gowns: [
      { id: 1, name: 'Princess Ball Gown', image: '/Images/Work/Gown/gown.jpg' },
      { id: 2, name: 'Elegant A-Line Bridal Gown', image: '/Images/Work/Gown/gown2.jpg' },
      { id: 3, name: 'Classic Mermaid Wedding Gown', image: '/Images/Work/Gown/gown3.jpg' },
      { id: 4, name: 'Luxury Lace Bridal Gown', image: '/Images/Work/Gown/gown4.webp' },
      
    ],
    Sarees: [
      { id: 1, name: 'Traditional Red Bridal Saree', image: '/Images/Work/Saree/1003_2__1.webp' },
      { id: 2, name: 'Elegant Zari Embroidered Saree', image: '/Images/Work/Saree/1005_2__1.webp' },
      { id: 3, name: 'Royal Kanjeevaram Bridal Saree', image: '/Images/Work/Saree/1006_4.webp' },
      { id: 4, name: 'Luxury Banarasi Silk Saree', image: '/Images/Work/Saree/1008_2.webp' },
      
    ],
    Blouses: [
      { id: 1, name: 'Designer Embroidered Blouse', image: '/Images/Work/Blouse /d935ec23-01b2-4a10-97f5-28a14be294791747305267975-SALWAR-STUDIO-Embroidered-V-Neck-Saree-Blouse-87717473052674-4.jpg' },
      { id: 2, name: 'Elegant Zari Work Blouse', image: '/Images/Work/Blouse /100f8d59-29e9-4212-a1ab-0559a311177a1696074598747SochEmbroideredSareeBlouse1.jpg' },
      { id: 3, name: 'Classic Backless Designer Blouse', image: '/Images/Work/Blouse /9ovhYDMC_a1064af71ce640f08210be3085874187.jpg' },
      { id: 4, name: 'Luxury Stone Work Blouse', image: '/Images/Work/Blouse /4ff7f625-452e-4649-9441-ce813bb0e7361713855400973-Soch-Embellished-V-Neck-Saree-Blouse-6881713855400873-6.jpg' },
     
    ],
  };

  const handleEnquire = (product) => {
    // Create prefilled WhatsApp message
    const message = `Hello! I'm interested in enquiring about: *${product.name}*\n\nPlease provide me with more details.`;
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in a new window/tab
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="w-full py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
      <div className="w-full max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#b00614] font-bold text-center mb-12">
          Featured Works
        </h2>

        {/* Tabs */}
        <div className="flex overflow-x-auto gap-2 md:gap-4 mb-8 border-b border-gray-200 pb-4 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`tabs-button px-4 md:px-6 py-2 md:py-3 bg-[#b00614] hover:bg-[#b00614] text-sm md:text-base font-semibold transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                activeTab === tab
                  ? 'bg-[#b00614] text-white border-b-2 border-[#b00614]'
                  : 'text-white hover:text-[#b00614] hover:bg-gray-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products[activeTab]?.map((product) => (
            <Card key={product.id} className="overflow-hidden group hover:shadow-xl transition-shadow duration-300">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0  group-hover:bg-black/40 transition-all duration-300" />
                {/* Enquire Button - appears on hover */}
                <div className="absolute inset-0 flex mb-2 items-end justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button
                    onClick={() => handleEnquire(product)}
                    className="enquire-now bg-[#b00614] hover:bg-[#8a0510] text-white px-8 py-3 text-lg font-semibold shadow-lg transform group-hover:scale-100 scale-95 transition-transform duration-300"
                  >
                    Enquire Now
                  </Button>
                </div>
              </div>
              <CardContent className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                  {product.name}
                </h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Featured;

