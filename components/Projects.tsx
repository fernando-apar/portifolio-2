import React from 'react';
import { PROJECTS } from '../constants';
import ProjectCard from './ProjectCard';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-neon-dark relative">
      {/* Background Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Projetos <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-blue">Selecionados</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Uma coleção de trabalhos que destacam minhas habilidades em resolver problemas e criar interfaces intuitivas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        
        <div className="mt-12 text-center">
             <a 
                href="https://github.com/fernando-apar" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-gray-400 hover:text-neon-blue transition-colors border-b border-transparent hover:border-neon-blue pb-1"
             >
                Ver mais no GitHub &rarr;
             </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;