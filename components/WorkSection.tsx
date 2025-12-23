
import React from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import { useElementOnScreen } from '../hooks/useElementOnScreen';

const ProjectCard: React.FC<{ project: Project; onSelect: () => void }> = ({ project, onSelect }) => (
  <button onClick={onSelect} className="group relative w-full h-full overflow-hidden rounded-2xl text-left focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-slate-900">
    <img
      src={project.imageUrl}
      alt={project.title}
      width={project.width}
      height={project.height}
      loading="lazy"
      className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-100 transition-opacity duration-500"></div>
    <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
        <div className="transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out">
            <h3 className="text-2xl md:text-3xl font-bold font-heading text-white">{project.title}</h3>
            <p className="text-md text-gray-300 mt-1">{project.category}</p>
        </div>
    </div>
  </button>
);

const AnimatedGridItem: React.FC<{ children: React.ReactNode; className?: string; index: number }> = ({ children, className, index }) => {
    const [ref, isVisible] = useElementOnScreen({ threshold: 0.1 });
    return (
        <div
            ref={ref}
            className={`${className} transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: `${index * 100}ms` }}
        >
            {children}
        </div>
    );
};


const WorkSection: React.FC<{onProjectSelect: (project: Project) => void}> = ({ onProjectSelect }) => {
  return (
    <section id="work" className="min-h-screen w-full flex flex-col justify-center py-16 md:py-24 px-8">
       <div className="w-full max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tighter text-white text-center mb-12 md:mb-16">Selected Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[minmax(25rem,_auto)] gap-8">
            {PROJECTS[0] && (
                <AnimatedGridItem className="lg:col-span-2 lg:row-span-2 h-full" index={0}>
                    <ProjectCard project={PROJECTS[0]} onSelect={() => onProjectSelect(PROJECTS[0])} />
                </AnimatedGridItem>
            )}
            {PROJECTS[1] && (
                <AnimatedGridItem className="lg:col-span-2 h-full" index={1}>
                    <ProjectCard project={PROJECTS[1]} onSelect={() => onProjectSelect(PROJECTS[1])} />
                </AnimatedGridItem>
            )}
            {PROJECTS[2] && (
                <AnimatedGridItem className="h-full" index={2}>
                    <ProjectCard project={PROJECTS[2]} onSelect={() => onProjectSelect(PROJECTS[2])} />
                </AnimatedGridItem>
            )}
            {PROJECTS[3] && (
                <AnimatedGridItem className="h-full" index={3}>
                    <ProjectCard project={PROJECTS[3]} onSelect={() => onProjectSelect(PROJECTS[3])} />
                </AnimatedGridItem>
            )}
             {PROJECTS[4] && (
                <AnimatedGridItem className="lg:col-span-2 h-full" index={4}>
                    <ProjectCard project={PROJECTS[4]} onSelect={() => onProjectSelect(PROJECTS[4])} />
                </AnimatedGridItem>
            )}
             {PROJECTS[5] && (
                <AnimatedGridItem className="h-full" index={5}>
                    <ProjectCard project={PROJECTS[5]} onSelect={() => onProjectSelect(PROJECTS[5])} />
                </AnimatedGridItem>
            )}
            <AnimatedGridItem index={6}>
                <a 
                    href="https://www.behance.net/yassermokhtari"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-full flex flex-col items-center justify-center bg-slate-800/50 hover:bg-teal-600 transition-all duration-300 rounded-2xl p-8 group text-center focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-slate-900 transform hover:scale-105"
                >
                    <h3 className="text-2xl text-white font-bold font-heading">Discover More</h3>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mt-4 text-gray-400 group-hover:text-white transform group-hover:translate-x-2 transition-transform duration-300 ease-in-out" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </a>
            </AnimatedGridItem>
        </div>
    </div>
    </section>
  );
};

export default WorkSection;
