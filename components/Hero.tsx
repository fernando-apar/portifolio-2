import React from 'react';
import { HERO_SUBTITLE, PROFILE_IMAGE_URL } from '../constants';

const Hero: React.FC = () => {
  const subtitleItems = HERO_SUBTITLE.split(' | ');

  const getLinkForItem = (item: string) => {
    // Since projects section is removed, all tags redirect to About or Contact
    return '#about';
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      
      {/* Background Effects */}
      <div className="absolute inset-0 bg-neon-dark">
        <div className="absolute inset-0 bg-hero-pattern opacity-10"></div>
        <div className="absolute top-0 -left-4 w-72 h-72 bg-neon-purple rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-0 -right-4 w-72 h-72 bg-neon-blue rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        
        {/* Subtitle Tags as Clickable Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {subtitleItems.map((item, index) => (
            <a 
              key={index}
              href={getLinkForItem(item)}
              className="px-4 py-1.5 rounded-full border border-neon-green/30 bg-neon-green/5 backdrop-blur-sm text-neon-green font-mono text-sm font-semibold tracking-wide uppercase hover:bg-neon-green/20 hover:shadow-[0_0_10px_rgba(10,255,0,0.2)] transition-all cursor-pointer"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Profile Image (Replacing Title) */}
        <div className="relative mx-auto w-64 h-64 md:w-80 md:h-80 mb-12 group">
            {/* Rotating Border Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-neon-blue border-r-neon-purple animate-spin-slow opacity-70"></div>
            
            {/* Glow Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 rounded-full blur-2xl group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Image Container */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/5 shadow-2xl">
                <img 
                    src={PROFILE_IMAGE_URL} 
                    alt="Fernando Cardoso" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>
        </div>

        {/* Description/CTA */}
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 leading-relaxed">
          Transformando ideias complexas em experiências digitais elegantes e funcionais.
        </p>

      </div>
    </section>
  );
};

export default Hero;