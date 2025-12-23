
import React from 'react';

const partnerLogos = [
  { 
    name: 'Greenscape Gardening',
    svg: '/GGLG.svg'
  },
  { 
    name: 'Yolove',
    svg: '/yolove.svg'
  },
  { 
    name: 'AIESEC',
    svg: '/aiesec.svg'
  },
  { 
    name: 'SW Logistics',
    svg: '/swl.svg'
  },
  { 
    name: 'Jobzyn',
    svg: '/jobzyn.svg'
  },
  { 
    name: 'DigiMedia',
    svg: '/digimedia.svg'
  }
];

const PartnersSection: React.FC = () => {
  const allLogos = [...partnerLogos, ...partnerLogos]; // Duplicate for seamless loop

  return (
    <section id="partners" className="w-full py-12 md:py-16">
      <div className="w-full max-w-7xl mx-auto px-8 text-center">
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-12">
          Trusted by Industry Leaders
        </h2>
      </div>
      <div className="relative w-full overflow-x-hidden">
        <div className="flex animate-marquee gap-16 md:gap-20">
          {allLogos.map((partner, index) => (
            <div key={index} aria-label={partner.name} className="flex-shrink-0 flex items-center justify-center w-32 sm:w-40">
              <div className="h-8 md:h-10 text-gray-500 filter grayscale">
                <img 
                  src={partner.svg} 
                  alt={partner.name}
                  className="h-full w-auto"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-slate-900 via-transparent to-slate-900"></div>
      </div>
    </section>
  );
};

export default PartnersSection;