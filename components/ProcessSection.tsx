
import React, { useState, useEffect, useRef } from 'react';
import { useElementOnScreen } from '../hooks/useElementOnScreen';

const processSteps = [
  {
    number: '01',
    title: 'Discover & Strategize',
    description: 'We start by diving deep into your brand, audience, and goals. This foundational stage involves research, workshops, and strategic planning to define a clear roadmap for success.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Design & Concept',
    description: 'With a solid strategy in place, our creative team begins crafting visual concepts. We explore mood boards, typography, and color palettes to create a unique and compelling brand identity.',
    icon: (
<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" className="bi bi-bezier2" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M1 2.5A1.5 1.5 0 0 1 2.5 1h1A1.5 1.5 0 0 1 5 2.5h4.134a1 1 0 1 1 0 1h-2.01q.269.27.484.605C8.246 5.097 8.5 6.459 8.5 8c0 1.993.257 3.092.713 3.7.356.476.895.721 1.787.784A1.5 1.5 0 0 1 12.5 11h1a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1-1.5 1.5h-1a1.5 1.5 0 0 1-1.5-1.5H6.866a1 1 0 1 1 0-1h1.711a3 3 0 0 1-.165-.2C7.743 11.407 7.5 10.007 7.5 8c0-1.46-.246-2.597-.733-3.355-.39-.605-.952-1-1.767-1.112A1.5 1.5 0 0 1 3.5 5h-1A1.5 1.5 0 0 1 1 3.5zM2.5 2a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm10 10a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5z"/>
</svg>
    ),
  },
  {
    number: '03',
    title: 'Refine & Iterate',
    description: 'Collaboration is key. We present our initial designs and work closely with you to gather feedback. Through iterative refinement, we perfect every detail until the vision is fully realized.',
    icon: (
<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" className="bi bi-vector-pen" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M10.646.646a.5.5 0 0 1 .708 0l4 4a.5.5 0 0 1 0 .708l-1.902 1.902-.829 3.313a1.5 1.5 0 0 1-1.024 1.073L1.254 14.746 4.358 4.4A1.5 1.5 0 0 1 5.43 3.377l3.313-.828zm-1.8 2.908-3.173.793a.5.5 0 0 0-.358.342l-2.57 8.565 8.567-2.57a.5.5 0 0 0 .34-.357l.794-3.174-3.6-3.6z"/>
  <path fill-rule="evenodd" d="M2.832 13.228 8 9a1 1 0 1 0-1-1l-4.228 5.168-.026.086z"/>
</svg>
    ),
  },
  {
    number: '04',
    title: 'Launch & Grow',
    description: 'The final step is bringing your brand to the world. We deliver all assets, style guides, and provide support for a successful launch, ensuring your new identity makes a powerful impact.',
    icon: (
<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" className="bi bi-rocket-takeoff" viewBox="0 0 16 16">
  <path d="M9.752 6.193c.599.6 1.73.437 2.528-.362s.96-1.932.362-2.531c-.599-.6-1.73-.438-2.528.361-.798.8-.96 1.933-.362 2.532"/>
  <path d="M15.811 3.312c-.363 1.534-1.334 3.626-3.64 6.218l-.24 2.408a2.56 2.56 0 0 1-.732 1.526L8.817 15.85a.51.51 0 0 1-.867-.434l.27-1.899c.04-.28-.013-.593-.131-.956a9 9 0 0 0-.249-.657l-.082-.202c-.815-.197-1.578-.662-2.191-1.277-.614-.615-1.079-1.379-1.275-2.195l-.203-.083a10 10 0 0 0-.655-.248c-.363-.119-.675-.172-.955-.132l-1.896.27A.51.51 0 0 1 .15 7.17l2.382-2.386c.41-.41.947-.67 1.524-.734h.006l2.4-.238C9.005 1.55 11.087.582 12.623.208c.89-.217 1.59-.232 2.08-.188.244.023.435.06.57.093q.1.026.16.045c.184.06.279.13.351.295l.029.073a3.5 3.5 0 0 1 .157.721c.055.485.051 1.178-.159 2.065m-4.828 7.475.04-.04-.107 1.081a1.54 1.54 0 0 1-.44.913l-1.298 1.3.054-.38c.072-.506-.034-.993-.172-1.418a9 9 0 0 0-.164-.45c.738-.065 1.462-.38 2.087-1.006M5.205 5c-.625.626-.94 1.351-1.004 2.09a9 9 0 0 0-.45-.164c-.424-.138-.91-.244-1.416-.172l-.38.054 1.3-1.3c.245-.246.566-.401.91-.44l1.08-.107zm9.406-3.961c-.38-.034-.967-.027-1.746.163-1.558.38-3.917 1.496-6.937 4.521-.62.62-.799 1.34-.687 2.051.107.676.483 1.362 1.048 1.928.564.565 1.25.941 1.924 1.049.71.112 1.429-.067 2.048-.688 3.079-3.083 4.192-5.444 4.556-6.987.183-.771.18-1.345.138-1.713a3 3 0 0 0-.045-.283 3 3 0 0 0-.3-.041Z"/>
  <path d="M7.009 12.139a7.6 7.6 0 0 1-1.804-1.352A7.6 7.6 0 0 1 3.794 8.86c-1.102.992-1.965 5.054-1.839 5.18.125.126 3.936-.896 5.054-1.902Z"/>
</svg>
    ),
  },
];

const TimelineItem: React.FC<{ step: typeof processSteps[0], index: number }> = ({ step, index }) => {
    const [ref, isVisible] = useElementOnScreen({ threshold: 0.4 });
    const isEven = index % 2 === 0;

    return (
        <div ref={ref} className="relative w-full">
            <div className={`md:flex items-center ${isEven ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Card container */}
                <div className="w-full md:w-1/2 md:px-8 py-4">
                    <div className={`bg-slate-800/50 border border-white/10 rounded-2xl p-8 h-full flex flex-col transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <div className="flex items-start justify-between">
                            <div className="text-rose-500">{step.icon}</div>
                            <span className="text-5xl font-bold text-white/10">{step.number}</span>
                        </div>
                        <h3 className="text-2xl font-heading font-bold text-white mt-4 mb-2">{step.title}</h3>
                        <p className="text-gray-400 flex-grow">{step.description}</p>
                    </div>
                </div>
                {/* Spacer on desktop */}
                <div className="hidden md:block w-1/2 px-8"></div>
            </div>

            {/* Dot on desktop */}
            <div className={`hidden md:flex absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 items-center justify-center w-10 h-10 rounded-full border-2 border-teal-500 bg-slate-900 transition-transform duration-500 ease-in-out ${isVisible ? 'scale-100' : 'scale-0'}`}>
                <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
            </div>
        </div>
    );
};

const ProcessSection: React.FC = () => {
    const [headerRef, isHeaderVisible] = useElementOnScreen({ threshold: 0.2 });
    const [timelineRef, isTimelineVisible] = useElementOnScreen({ threshold: 0.05 });

    return (
        <section id="process" className="w-full flex flex-col justify-center py-16 md:py-24 px-8 overflow-hidden">
            <div className="w-full max-w-7xl mx-auto">
                 <div ref={headerRef} className={`text-center mb-12 md:mb-20 transition-opacity duration-1000 ${isHeaderVisible ? 'opacity-100' : 'opacity-0'}`}>
                    <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tighter text-white">Our Creative Process</h2>
                    <p className="mt-4 text-lg text-gray-400 max-w-3xl mx-auto">
                        A structured approach to creativity, ensuring every project is delivered with precision and passion.
                    </p>
                </div>
                
                <div ref={timelineRef} className="relative flex flex-col items-center gap-y-8 md:gap-y-0">
                    {/* The timeline line */}
                    <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-0.5 bg-white/10 transition-all duration-1000 ease-out" style={{ height: isTimelineVisible ? '100%' : '0%' }}></div>
                    
                    {processSteps.map((step, index) => (
                        <TimelineItem key={step.number} step={step} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProcessSection;
