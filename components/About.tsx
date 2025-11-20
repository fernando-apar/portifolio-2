import React from 'react';
import { SKILLS, PROFILE_IMAGE_URL } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl font-bold text-white mb-6 flex items-center">
              Sobre <span className="text-neon-purple ml-2">Mim</span>
              <div className="h-1 w-20 bg-neon-purple ml-4 rounded-full"></div>
            </h2>
            
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                Sou um desenvolvedor apaixonado por tecnologia e design. Minha jornada começou com a curiosidade de entender como as coisas funcionavam na web e evoluiu para uma carreira focada em criar soluções digitais de ponta.
              </p>
              <p>
                Minha missão é construir aplicações que não apenas funcionem perfeitamente, mas que também encantem o usuário visualmente. Acredito que o código limpo e uma boa interface caminham juntos.
              </p>
            </div>

            {/* Skills Grid */}
            <div className="mt-10">
              <h3 className="text-xl font-semibold text-white mb-4">Tech Stack</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {SKILLS.map((skill) => (
                  <div 
                    key={skill.name}
                    className="flex items-center p-3 rounded-lg bg-gray-900/50 border border-gray-800 hover:border-neon-blue/50 transition-all duration-300 group"
                  >
                    <skill.icon className={`h-6 w-6 mr-3 ${skill.color} group-hover:scale-110 transition-transform`} />
                    <span className="text-gray-300 text-sm font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Image/Visual Content */}
          <div className="order-1 lg:order-2 flex justify-center relative">
             {/* Soft Glow Background */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-neon-blue/20 via-purple-500/10 to-neon-green/10 blur-3xl rounded-full pointer-events-none"></div>

             {/* Image Container */}
            <div className="relative w-64 sm:w-80 rounded-2xl overflow-hidden border border-white/10 shadow-2xl transform transition-transform duration-500 hover:scale-[1.02]">
                 <img 
                    src={PROFILE_IMAGE_URL} 
                    alt="Fernando Cardoso" 
                    className="w-full h-auto object-cover"
                 />
                 {/* Subtle Overlay for depth */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-60"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;