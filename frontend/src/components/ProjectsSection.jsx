import React, { useState, useEffect, useRef } from 'react';
import { Building, Home, CheckCircle, Users } from 'lucide-react';

const ProjectsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({ interior: 0, construction: 0, clients: 0 });
  const sectionRef = useRef(null);

  const stats = [
    {
      icon: Home,
      value: 50,
      label: 'Interior Projects',
      suffix: '+',
      color: '#C9A961'
    },
    {
      icon: Building,
      value: 100,
      label: 'Construction Projects',
      suffix: '+',
      color: '#6B1D3A'
    },
    {
      icon: Users,
      value: 150,
      label: 'Happy Clients',
      suffix: '+',
      color: '#C9A961'
    },
    {
      icon: CheckCircle,
      value: 8,
      label: 'Years of Excellence',
      suffix: '',
      color: '#6B1D3A'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setCounts({
          interior: Math.floor(50 * progress),
          construction: Math.floor(100 * progress),
          clients: Math.floor(150 * progress)
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setCounts({ interior: 50, construction: 100, clients: 150 });
        }
      }, stepDuration);

      return () => clearInterval(timer);
    }
  }, [isVisible]);

  return (
    <section id="projects" ref={sectionRef} className="py-20 bg-gradient-to-br from-[#6B1D3A] to-[#4A1429] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg",%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="h-1 w-20 bg-[#C9A961] mx-auto mb-4"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Our <span className="text-[#C9A961]">Achievements</span>
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Numbers that reflect our commitment to excellence
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const displayValue = index === 0 ? counts.interior : index === 1 ? counts.construction : index === 2 ? counts.clients : 8;
            
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:bg-white/20 border border-white/20"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                  <Icon className="text-[#C9A961]" size={32} />
                </div>
                <div className="text-5xl font-bold text-white mb-2">
                  {displayValue}{stat.suffix}
                </div>
                <div className="text-gray-200 font-medium text-lg">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-white/10 backdrop-blur-md rounded-2xl px-8 py-6 border border-white/20">
            <p className="text-white text-lg">
              <span className="font-bold text-[#C9A961]">Trusted by leading businesses</span> across residential, commercial, and industrial sectors
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;