import React from 'react';
import { Home, Building2, Palette, Hammer, Shield, Wrench } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      category: 'Interior Works',
      icon: Home,
      image: 'https://images.unsplash.com/photo-1747992021633-762a63985d01?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbiUyMHdvcmtzcGFjZXxlbnwwfHx8fDE3NjI5NDgyOTN8MA&ixlib=rb-4.1.0&q=85',
      description: 'Complete interior design and execution services with our own manufacturing capabilities',
      offerings: [
        { icon: Palette, text: 'Custom Design Solutions' },
        { icon: Hammer, text: 'Complete Execution' },
        { icon: Building2, text: 'Own Factory & Experience Center' },
        { icon: Wrench, text: 'Premium Quality Materials' }
      ]
    },
    {
      category: 'Construction',
      icon: Building2,
      image: 'https://images.unsplash.com/photo-1599995903128-531fc7fb694b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlfGVufDB8fHx8MTc2Mjk0ODI4MXww&ixlib=rb-4.1.0&q=85',
      description: 'Comprehensive construction services delivering turnkey building solutions',
      offerings: [
        { icon: Palette, text: 'Architectural Design' },
        { icon: Building2, text: 'Structural Design & PEB Structure' },
        { icon: Shield, text: 'Planning & Supervision' },
        { icon: Wrench, text: 'Waterproofing Solutions' },
        { icon: Hammer, text: 'Terofyn Gypsum Plaster' },
        { icon: Home, text: 'Total Turnkey Contract Solutions' }
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="h-1 w-20 bg-[#C9A961] mx-auto mb-4"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Our <span className="text-[#C9A961]">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive solutions for all your interior and construction needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-16">
          {services.map((service, index) => {
            const CategoryIcon = service.icon;
            return (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-8 items-center`}
              >
                {/* Image Side */}
                <div className="w-full lg:w-1/2">
                  <div className="relative group overflow-hidden rounded-2xl shadow-2xl">
                    <img
                      src={service.image}
                      alt={service.category}
                      className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#6B1D3A]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <CategoryIcon className="text-white mb-2" size={40} />
                      <h3 className="text-2xl font-bold text-white">{service.category}</h3>
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2">
                  <div className="space-y-6">
                    <div>
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-[#C9A961]/10 rounded-full mb-4">
                        <CategoryIcon className="text-[#C9A961]" size={32} />
                      </div>
                      <h3 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                        {service.category}
                      </h3>
                      <p className="text-lg text-gray-600 mb-6">{service.description}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {service.offerings.map((offering, idx) => {
                        const OfferingIcon = offering.icon;
                        return (
                          <div
                            key={idx}
                            className="flex items-start space-x-3 p-4 bg-[#F5F1E8] rounded-lg hover:bg-[#C9A961]/10 transition-colors duration-300"
                          >
                            <OfferingIcon className="text-[#C9A961] flex-shrink-0 mt-1" size={20} />
                            <span className="text-gray-700 font-medium">{offering.text}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;