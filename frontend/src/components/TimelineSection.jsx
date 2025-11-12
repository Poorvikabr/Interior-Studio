import React from 'react';
import { Calendar, TrendingUp, Award, Target } from 'lucide-react';

const TimelineSection = () => {
  const milestones = [
    {
      year: '2016',
      icon: Calendar,
      title: 'Foundation',
      description: 'MG Innovators was established with a vision to revolutionize interior design and construction services',
      color: '#C9A961'
    },
    {
      year: '2018',
      icon: TrendingUp,
      title: 'Rapid Growth',
      description: 'Expanded operations with own manufacturing facility and experience center, completing 30+ projects',
      color: '#6B1D3A'
    },
    {
      year: '2020',
      icon: Award,
      title: 'Industry Recognition',
      description: 'Received multiple awards for design excellence and became a preferred partner for commercial projects',
      color: '#C9A961'
    },
    {
      year: '2024',
      icon: Target,
      title: 'Excellence Milestone',
      description: 'Achieved 150+ completed projects milestone with 100% client satisfaction and expanded service portfolio',
      color: '#6B1D3A'
    }
  ];

  return (
    <section className="py-20 bg-[#F5F1E8]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="h-1 w-20 bg-[#C9A961] mx-auto mb-4"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Our <span className="text-[#C9A961]">Journey</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A timeline of growth, innovation, and excellence
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#C9A961] via-[#6B1D3A] to-[#C9A961]"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content Card */}
                  <div className={`w-full md:w-5/12 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                      <div className={`flex items-center gap-4 mb-4 ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                        <div
                          className="inline-flex items-center justify-center w-12 h-12 rounded-full"
                          style={{ backgroundColor: `${milestone.color}20` }}
                        >
                          <Icon style={{ color: milestone.color }} size={24} />
                        </div>
                        <h3 className="text-3xl font-bold" style={{ color: milestone.color }}>
                          {milestone.year}
                        </h3>
                      </div>
                      <h4 className="text-2xl font-bold text-gray-900 mb-3">{milestone.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Center Icon */}
                  <div className="hidden md:flex w-2/12 justify-center">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg border-4 border-white z-10"
                      style={{ backgroundColor: milestone.color }}
                    >
                      <Icon className="text-white" size={28} />
                    </div>
                  </div>

                  {/* Empty Space */}
                  <div className="hidden md:block w-5/12"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;