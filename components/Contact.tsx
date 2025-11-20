import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { SOCIALS } from '../constants';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-black to-zinc-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Vamos Trabalhar Juntos?</h2>
          <p className="text-gray-400">
            Tem um projeto em mente ou apenas quer dizer oi? Sinta-se à vontade para mandar uma mensagem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 bg-zinc-900/50 border border-zinc-800 p-8 rounded-2xl backdrop-blur-sm shadow-2xl">
          
          {/* Social Side */}
          <div className="md:col-span-2 flex flex-col justify-center space-y-6 border-b md:border-b-0 md:border-r border-zinc-800 pb-8 md:pb-0 md:pr-8">
            <h3 className="text-xl font-semibold text-white mb-2">Conecte-se</h3>
            {SOCIALS.map((social) => (
              <a 
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center p-3 rounded-lg bg-black/40 hover:bg-neon-blue/10 border border-zinc-800 hover:border-neon-blue/50 transition-all duration-300 group"
              >
                <social.icon className="w-5 h-5 text-gray-400 group-hover:text-neon-blue mr-3 transition-colors" />
                <span className="text-gray-300 group-hover:text-white">{social.name}</span>
              </a>
            ))}
          </div>

          {/* Form Side */}
          <div className="md:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">Nome</label>
                <input 
                  type="text" 
                  id="name"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  className="w-full px-4 py-3 bg-black/60 border border-zinc-700 rounded-lg focus:ring-2 focus:ring-neon-purple focus:border-transparent text-white placeholder-gray-600 outline-none transition-all"
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">Email</label>
                <input 
                  type="email" 
                  id="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className="w-full px-4 py-3 bg-black/60 border border-zinc-700 rounded-lg focus:ring-2 focus:ring-neon-purple focus:border-transparent text-white placeholder-gray-600 outline-none transition-all"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1">Mensagem</label>
                <textarea 
                  id="message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  className="w-full px-4 py-3 bg-black/60 border border-zinc-700 rounded-lg focus:ring-2 focus:ring-neon-purple focus:border-transparent text-white placeholder-gray-600 outline-none transition-all resize-none"
                  placeholder="Como posso ajudar?"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-3 px-6 bg-gradient-to-r from-neon-blue to-neon-purple hover:from-cyan-400 hover:to-purple-500 text-white font-bold rounded-lg shadow-lg hover:shadow-neon-purple/25 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
              >
                {isSubmitted ? 'Enviado!' : (
                  <>
                    Enviar Mensagem
                    <Send className="ml-2 h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;