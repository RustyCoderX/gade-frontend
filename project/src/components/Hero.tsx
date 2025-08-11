import React, { useState, useEffect } from 'react';
import { ArrowRight, Shield, Search, MessageCircle } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  const [currentHeadline, setCurrentHeadline] = useState(0);
  const headlines = [
    'Find Laws Faster',
    'Get Legal Help Instantly',
    'Know Your Rights',
    'Navigate Legal Complexities'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeadline((prev) => (prev + 1) % headlines.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [headlines.length]);

  const features = [
    { icon: Search, title: 'Quick Search', description: 'Find relevant IPC sections instantly' },
    { icon: MessageCircle, title: 'AI Assistant', description: 'Get personalized legal guidance' },
    { icon: Shield, title: 'Reliable Info', description: 'Accurate and up-to-date legal data' }
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-primary via-blue-accent-primary to-navy-dark">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221.5%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            LegalEase
          </h1>
          
          <div className="h-20 mb-8">
            <h2 className="text-2xl md:text-4xl font-semibold text-gold-primary">
              {headlines.map((headline, index) => (
                <span
                  key={index}
                  className={`absolute left-1/2 transform -translate-x-1/2 transition-all duration-1000 ${
                    index === currentHeadline
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  {headline}
                </span>
              ))}
            </h2>
          </div>

          <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
            Your comprehensive guide to Indian Penal Code sections with AI-powered assistance
            for instant legal insights and expert guidance.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
            <button
              onClick={onGetStarted}
              className="group bg-gold-primary hover:bg-gold-primary/90 text-navy-primary px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center space-x-2 shadow-xl"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            
            <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-navy-primary px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105">
              Learn More
            </button>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="bg-gold-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-navy-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-200">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-subtle">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;