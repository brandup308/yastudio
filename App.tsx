
import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import WorkSection from './components/WorkSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import ProjectModal from './components/ProjectModal';
import { Project } from './types';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import TestimonialsSection from './components/TestimonialsSection';
import StatsSection from './components/StatsSection';
import Footer from './components/Footer';
import PartnersSection from './components/PartnersSection';

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
    setIsModalVisible(true);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling when modal is open
  };

  const handleCloseModal = () => {
    setIsModalVisible(false); // Start the closing animation
    // Wait for the animation to finish before clearing the project and re-enabling scroll
    setTimeout(() => {
      setSelectedProject(null);
      document.body.style.overflow = ''; 
    }, 500); // This duration should match the modal's transition duration
  };

  return (
    <div className="relative w-screen bg-slate-900 flex flex-col">
      <div 
        className="absolute inset-0 bg-gradient-to-br from-teal-600/20 via-transparent to-rose-500/10"
        style={{
          backgroundAttachment: 'fixed'
        }}
      />
      <Header />
      <main 
        id="scroll-container"
        className={`w-full transition-opacity duration-500 ${isModalVisible ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}
      >
        <HeroSection />
        <PartnersSection />
        <ServicesSection />
        <StatsSection />
        <ProcessSection />
        <WorkSection onProjectSelect={handleProjectSelect} />
        <TestimonialsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <ProjectModal project={selectedProject} isVisible={isModalVisible} onClose={handleCloseModal} />
    </div>
  );
};

export default App;