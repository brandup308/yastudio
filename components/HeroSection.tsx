import React, { useState, useEffect } from 'react';
import ParticleNetwork from './ParticleNetwork';

const AnimatedChar: React.FC<{ char: string; delay: number }> = ({ char, delay }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <span
      className={`inline-block transition-all duration-500 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
    >
      {char === ' ' ? '\u00A0' : char}
    </span>
  );
};

const HeroSection: React.FC = () => {
  const [showText, setShowText] = useState(false);
  const headline = "Weaving Digital Narratives that Captivate.";

  useEffect(() => {
    const timer = setTimeout(() => setShowText(true), headline.length * 50 + 500);
    return () => clearTimeout(timer);
  }, [headline.length]);

  const handleCtaClick = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen w-full flex flex-col items-center justify-center text-center p-8 overflow-hidden">
      <ParticleNetwork />
      <div className="absolute inset-0 z-1 bg-black/60 backdrop-blur-sm"></div>
      
      <div className="relative z-10 max-w-4xl">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tighter text-white leading-tight">
          {headline.split('').map((char, index) => (
            <AnimatedChar key={index} char={char} delay={index * 50} />
          ))}
        </h2>
        <p className={`mt-6 text-lg md:text-xl text-rose-500 max-w-3xl mx-auto transition-opacity duration-1000 ${showText ? 'opacity-100' : 'opacity-0'}`}>
          I partner with ambitious brands to design and build category-defining digital experiences. From initial strategy to final pixel, let's create something unforgettable.
        </p>
         <div className={`mt-10 transition-all duration-1000 delay-300 ${showText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
              <a 
                href="https://calendly.com/y-yassermokhtari/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 text-md font-bold text-white bg-teal-600 rounded-full hover:bg-teal-500 transition-all duration-300 transform hover:scale-105"
              >
                Book a Consultation Call
              </a>
        </div>
      </div>
       <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none z-5"></div>
    </section>
  );
};

export default HeroSection;