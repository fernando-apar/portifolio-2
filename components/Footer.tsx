import React from 'react';
import { OWNER_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-zinc-900 relative">
      {/* Neon Line Top */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-blue to-transparent opacity-50"></div>
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
            {OWNER_NAME}
          </span>
        </div>
        
        <div className="text-gray-500 text-sm text-center md:text-right">
          <p>&copy; {new Date().getFullYear()} Fernando Cardoso. Todos os direitos reservados.</p>
          <p className="mt-1 text-xs">Feito com React, Tailwind & Café.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;