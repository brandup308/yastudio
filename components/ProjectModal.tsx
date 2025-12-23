
import React, { useEffect } from 'react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  isVisible: boolean;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, isVisible, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
      // The main container now handles the opacity transition and pointer events.
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-500 ease-out ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      onClick={onClose}
    >
      {/* This backdrop is now a simple, non-transitioning element whose opacity is controlled by the parent. */}
      <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md"></div>
      
      <div
        onClick={(e) => e.stopPropagation()}
        // The content container only transitions its scale. Its opacity is inherited from the parent.
        className={`relative w-full max-w-4xl max-h-[90vh] bg-slate-900/95 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isVisible ? 'scale-100' : 'scale-95'}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 h-full">
            <div className="relative h-64 md:h-auto">
                 <img src={project.imageUrl} alt={project.title} className="absolute inset-0 w-full h-full object-cover"/>
            </div>
            <div className="p-8 md:p-10 flex flex-col overflow-y-auto">
                <div>
                    <span className="text-sm font-medium text-rose-500">{project.category}</span>
                    <h2 id="project-title" className="text-3xl md:text-4xl font-heading font-bold text-white mt-2">{project.title}</h2>
                    <p className="text-gray-400 mt-4 text-base leading-relaxed">{project.description}</p>
                </div>
                {project.outcomes && project.outcomes.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-white/10">
                        <h3 className="text-lg font-heading font-semibold text-white">Key Outcomes</h3>
                        <ul className="mt-4 space-y-2">
                            {project.outcomes.map((outcome, index) => (
                                <li key={index} className="flex items-start">
                                    <svg className="w-5 h-5 text-rose-500 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                    <span className="text-gray-400">{outcome}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>

        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors rounded-full p-2 bg-black/20 hover:bg-black/50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ProjectModal;