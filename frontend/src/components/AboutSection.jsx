import React from 'react';
import { Award, Users, Lightbulb, Target } from 'lucide-react';

const AboutSection = () => {
  const directors = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDB8fHx8MTc2MjkxODY5Mnww&ixlib=rb-4.1.0&q=85',
      description: 'With over 15 years of experience in interior design and construction, Rajesh leads MG Innovators with a vision to create spaces that inspire and transform lives. His expertise in design-build methodology and sustainable construction has been instrumental in establishing the company as a trusted name in the industry.'
    },
    {
      name: 'Priya Sharma',
      role: 'Director of Design',
      image: 'https://images.unsplash.com/photo-1758518727888-ffa196002e59?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDB8fHx8MTc2MjkxODY5Mnww&ixlib=rb-4.1.0&q=85',
      description: 'Priya brings a unique blend of creativity and technical precision to every project. Her innovative approach to interior design and her commitment to excellence have earned MG Innovators numerous accolades. She specializes in creating functional yet aesthetic spaces that reflect the personality of their occupants.'
    }
  ];

  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering superior quality in every project'
    },
    {
      icon: Users,
      title: 'Client-Centric',
      description: 'Your vision is our mission, always putting clients first'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Embracing cutting-edge design and construction techniques'
    },
    {
      icon: Target,
      title: 'Precision',
      description: 'Meticulous attention to detail in every aspect'
    }
  ];

  return (
    <section id="about" className="py-20 bg-[#F5F1E8]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="h-1 w-20 bg-[#C9A961] mx-auto mb-4"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            About <span className="text-[#C9A961]">MG Innovators</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transforming spaces into extraordinary experiences since 2016
          </p>
        </div>

        {/* Company Description */}
        <div className="mb-20">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              MG Innovators is a premier interior design and construction company dedicated to creating exceptional spaces that blend functionality with aesthetic excellence. Since our establishment in 2016, we have successfully completed over 150 projects, ranging from luxurious residential interiors to large-scale commercial constructions.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our state-of-the-art factory and experience center allow us to offer end-to-end solutions, from initial design concepts to final execution. We pride ourselves on our ability to deliver turnkey solutions that exceed client expectations while maintaining the highest standards of quality and craftsmanship.
            </p>
          </div>
        </div>

        {/* Directors Section */}
        <div className="mb-20">
          <h3 className="text-3xl font-serif font-bold text-center text-gray-900 mb-12">
            Meet Our <span className="text-[#C9A961]">Leadership</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-12">
            {directors.map((director, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={director.image}
                    alt={director.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#6B1D3A]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="p-8">
                  <div className="border-l-4 border-[#C9A961] pl-4 mb-4">
                    <h4 className="text-2xl font-bold text-gray-900">{director.name}</h4>
                    <p className="text-[#C9A961] font-medium text-lg">{director.role}</p>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{director.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div>
          <h3 className="text-3xl font-serif font-bold text-center text-gray-900 mb-12">
            Our Core <span className="text-[#C9A961]">Values</span>
          </h3>
          <div className="grid md:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#C9A961]/10 rounded-full mb-4">
                    <Icon className="text-[#C9A961]" size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h4>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;