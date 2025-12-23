import React from 'react';

const softwareLogos = [
  {
    name: 'Figma',
    logo: (
      <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="500" height="500" rx="80" fill="black"/>
<path d="M150 350C150 322.386 172.386 300 200 300H250V350C250 377.614 227.614 400 200 400C172.386 400 150 377.614 150 350Z" fill="#24CB71"/>
<path d="M250 100V200H300C327.614 200 350 177.614 350 150C350 122.386 327.614 100 300 100H250Z" fill="#FF7237"/>
<path d="M299.584 300C327.198 300 349.584 277.614 349.584 250C349.584 222.386 327.198 200 299.584 200C271.969 200 249.584 222.386 249.584 250C249.584 277.614 271.969 300 299.584 300Z" fill="#00B6FF"/>
<path d="M150 150C150 177.614 172.386 200 200 200H250V100H200C172.386 100 150 122.386 150 150Z" fill="#FF3737"/>
<path d="M150 250C150 277.614 172.386 300 200 300H250V200H200C172.386 200 150 222.386 150 250Z" fill="#874FFF"/>
</svg>
    ),
  },
  {
    name: 'Adobe Illustrator',
    logo: (
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2 12.1333C2 8.58633 2 6.81283 2.69029 5.45806C3.29749 4.26637 4.26637 3.29749 5.45806 2.69029C6.81283 2 8.58633 2 12.1333 2H19.8667C23.4137 2 25.1872 2 26.5419 2.69029C27.7336 3.29749 28.7025 4.26637 29.3097 5.45806C30 6.81283 30 8.58633 30 12.1333V19.8667C30 23.4137 30 25.1872 29.3097 26.5419C28.7025 27.7336 27.7336 28.7025 26.5419 29.3097C25.1872 30 23.4137 30 19.8667 30H12.1333C8.58633 30 6.81283 30 5.45806 29.3097C4.26637 28.7025 3.29749 27.7336 2.69029 26.5419C2 25.1872 2 23.4137 2 19.8667V12.1333Z" fill="#330000"/>
<path d="M15.5686 19.5963H11.2297L10.3469 22.409C10.3224 22.5135 10.2262 22.5875 10.1215 22.5823H7.92384C7.79851 22.5823 7.75469 22.5117 7.79236 22.3704L11.549 11.2738C11.5866 11.1582 11.6242 11.0266 11.6617 10.8789C11.7109 10.6218 11.736 10.3606 11.7369 10.0987C11.7261 10.0213 11.7941 9.95294 11.8683 9.96378H14.8549C14.9424 9.96378 14.9924 9.9959 15.0051 10.0601L19.269 22.3897C19.3065 22.5182 19.269 22.5824 19.1563 22.5823H16.7144C16.6288 22.5921 16.547 22.5334 16.5266 22.4475L15.5686 19.5963ZM11.9059 17.1689H14.8737C14.3861 15.5027 13.8358 13.8584 13.3898 12.1793C12.9086 13.8613 12.3836 15.5365 11.9059 17.1689Z" fill="#FF9A00"/>
<path d="M21.8045 12.0058C21.6129 12.0137 21.4219 11.98 21.2438 11.907C21.0658 11.834 20.9048 11.7232 20.7714 11.582C20.6384 11.4346 20.535 11.2618 20.4673 11.0733C20.3996 10.8849 20.3689 10.6846 20.3769 10.4839C20.3701 10.2852 20.4042 10.0873 20.477 9.90305C20.5499 9.71881 20.6598 9.5524 20.7996 9.41468C20.938 9.27839 21.1014 9.17161 21.2804 9.10052C21.4593 9.02942 21.6502 8.99543 21.842 9.00049C22.2929 9.00049 22.6466 9.13856 22.9033 9.41468C23.0329 9.55818 23.1336 9.72648 23.1997 9.90995C23.2657 10.0934 23.2959 10.2885 23.2883 10.4839C23.2962 10.6853 23.2645 10.8864 23.1951 11.075C23.1258 11.2636 23.0201 11.436 22.8845 11.582C22.7428 11.7253 22.5736 11.8369 22.3878 11.9099C22.2019 11.9828 22.0033 12.0155 21.8045 12.0058ZM20.5084 22.3896V13.181C20.5084 13.0654 20.5583 13.0076 20.6587 13.0076H22.9691C23.0691 13.0076 23.1192 13.0654 23.1193 13.181V22.3896C23.1193 22.5182 23.0692 22.5824 22.9691 22.5823H20.6775C20.5648 22.5823 20.5084 22.5181 20.5084 22.3896Z" fill="#FF9A00"/>
</svg>
    ),
  },
  {
    name: 'Adobe Photoshop',
    logo: (
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2 12.1333C2 8.58633 2 6.81283 2.69029 5.45806C3.29749 4.26637 4.26637 3.29749 5.45806 2.69029C6.81283 2 8.58633 2 12.1333 2H19.8667C23.4137 2 25.1872 2 26.5419 2.69029C27.7336 3.29749 28.7025 4.26637 29.3097 5.45806C30 6.81283 30 8.58633 30 12.1333V19.8667C30 23.4137 30 25.1872 29.3097 26.5419C28.7025 27.7336 27.7336 28.7025 26.5419 29.3097C25.1872 30 23.4137 30 19.8667 30H12.1333C8.58633 30 6.81283 30 5.45806 29.3097C4.26637 28.7025 3.29749 27.7336 2.69029 26.5419C2 25.1872 2 23.4137 2 19.8667V12.1333Z" fill="#001E36"/>
<path d="M8 22.5162V10.2034C8 10.1197 8.035 10.0718 8.11667 10.0718C9.3223 10.0718 10.5274 10 11.7333 10C13.6902 10 15.809 10.6691 16.5517 12.7162C16.7267 13.2188 16.82 13.7333 16.82 14.2718C16.82 15.3009 16.5867 16.1504 16.12 16.8205C14.8164 18.6923 12.557 18.6632 10.5317 18.6632V22.5043C10.5475 22.618 10.4506 22.6718 10.3567 22.6718H8.14C8.04667 22.6718 8 22.6239 8 22.5162ZM10.5433 12.3812V16.4017C11.3464 16.4605 12.1867 16.4669 12.9583 16.2103C13.8102 15.9645 14.2767 15.2272 14.2767 14.3436C14.3003 13.5907 13.8901 12.8683 13.1917 12.5966C12.4294 12.2796 11.3662 12.2606 10.5433 12.3812Z" fill="#31A8FF"/>
<path d="M24.0967 15.6074C23.7437 15.4213 23.3677 15.2852 22.979 15.2028C22.4796 15.0853 20.5098 14.6737 20.509 15.7037C20.5265 16.2787 21.4393 16.5604 21.8426 16.7247C23.2585 17.2108 24.8607 18.0797 24.8292 19.8264C24.8725 22.0008 22.7657 22.8701 20.9598 22.8703C20.0197 22.88 19.0403 22.7344 18.1799 22.3308C18.0977 22.2873 18.0449 22.1944 18.0484 22.0996V20.019C18.0391 19.9356 18.1287 19.8627 18.1987 19.9227C19.0417 20.4325 20.0409 20.6801 21.0162 20.6933C21.4467 20.6933 22.2999 20.6516 22.2935 20.019C22.2935 19.412 21.2728 19.1329 20.8659 18.9787C20.2761 18.7682 19.7169 18.4765 19.2036 18.1118C18.4862 17.6001 18.0362 16.7797 18.0484 15.8771C18.0442 13.8297 19.9835 12.9107 21.73 12.9103C22.5464 12.9035 23.4232 12.964 24.1832 13.2956C24.2925 13.3277 24.3151 13.4429 24.3147 13.546V15.4918C24.3216 15.6126 24.1875 15.6537 24.0967 15.6074Z" fill="#31A8FF"/>
</svg>
    ),
  },
   { 
    name: 'Webflow', 
    logo: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><title>Webflow</title><path d="M15.42 16.31s.005-9.421 0-9.42c-.004-.336.265-.61.594-.615.32-.005.582.25.594.568.015.414.004 9.462 0 9.466-.004.34-.265.61-.594.615-.32-.005-.582-.25-.594-.568-.016-.41-.004-9.406 0-9.41zm-6.84 0c.002-4.108 0-9.42 0-9.42-.004-.336.265-.61.594-.615.32-.005.582.25.594.568.015.414.002 9.462 0 9.466-.004.34-.265.61-.594.615-.32-.005-.582-.25-.594-.568-.013-.41-.002-4.793 0-5.325.002 4.41.002 4.41 0 4.225zm-3.42 0c.002-4.108 0-9.42 0-9.42-.004-.336.265-.61.594-.615.32-.005.582.25.594.568.015.414.002 9.462 0 9.466-.004.34-.265.61-.594.615-.32-.005-.582-.25-.594-.568 0-.41-.002-4.793 0-5.325.002 4.41.002 4.41 0 4.225zM24 12.374c0 1.284-.33 2.56-.967 3.704-1.29 2.31-3.64 3.92-6.28 4.38-2.64.46-5.37-.2-7.46-1.84-2.09-1.64-3.32-4.1-3.28-6.68.03-2.58 1.3-5.07 3.36-6.66 2.06-1.59 4.77-2.22 7.37-1.72 2.6.5 4.9 2.16 6.13 4.47.7 1.3.99 2.7.99 4.1.03 0 .03 0 0 0z"/></svg>
  },
  { 
    name: 'Framer', 
    logo: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><title>Framer</title><path d="M4 0h16v8h-8v8h8v8H4V0zm4 4v4h4V4H8z"/></svg>
  },
  {
    name: 'Spline',
    logo: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><title>Spline</title><path d="M11.996 3.42c-2.004 0-3.86.77-5.244 2.155-2.88 2.88-2.88 7.56 0 10.44 2.88 2.88 7.56 2.88 10.44 0 2.88-2.88 2.88-7.56 0-10.44-1.383-1.384-3.24-2.155-5.2-2.155zm-2.62 3.91c.96-.96 2.24-1.49 3.58-1.49 1.29 0 2.51.48 3.48 1.45.96.96 1.49 2.24 1.49 3.58 0 1.29-.48 2.51-1.45 3.48-.96.96-2.24 1.49-3.58 1.49-1.29 0-2.51-.48-3.48-1.45-.96-.96-1.49-2.24-1.49-3.58 0-1.29.48-2.51 1.45-3.48z"/></svg>
  }
];


const AboutSection: React.FC = () => {
  return (
    <section id="about" className="w-full flex flex-col justify-center py-16 md:py-24 px-8 bg-slate-800/20">
      <div className="w-full max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tighter text-white">Meet the Designer</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-3xl mx-auto">A glimpse into the mind behind the pixels—where strategy meets artistry.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 max-w-6xl mx-auto">
          <div className="flex justify-center items-center">
            
            <div className="group w-64 h-96 md:w-80 md:h-[450px]" style={{ perspective: '1000px' }}>
              <div className="relative w-full h-full transition-transform duration-700 ease-in-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Card Front */}
                <div className="absolute w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(0deg)] rounded-2xl bg-slate-800 border border-white/10 overflow-hidden flex flex-col justify-end text-left">
                  {/* Image */}
                  <img
                      src="https://i.ibb.co/99yh78Vx/picofme-1.png"
                      alt="Yasser Mokhtari"
                      className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Gradient Overlay for text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  {/* Text content */}
                  <div className="relative p-6 z-10">
                      <h3 className="text-3xl font-heading font-bold tracking-tighter text-white">Yasser Mokhtari</h3>
                      <p className="mt-2 text-lg text-rose-500">Brand/Graphic Designer</p>
                  </div>
                </div>

                {/* Card Back */}
                <div className="absolute w-full h-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl bg-slate-900 border border-white/10 p-8 flex flex-col justify-center items-center">
                   <h4 className="text-xl font-bold text-white mb-6">My Toolkit</h4>
                   <div className="grid grid-cols-3 gap-6">
                      {softwareLogos.map((tool) => (
                        <div key={tool.name} className="flex flex-col items-center text-center text-gray-400" title={tool.name}>
                          <div className="w-12 h-12">
                            {tool.logo}
                          </div>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </div>

          </div>
          <div className="text-center md:text-left flex flex-col justify-center">
            <p className="text-lg text-gray-400">
              I'm the creative force behind YASTUDIO. For me, design is more than just aesthetics; it's a language that builds bridges between brands and their people. I'm passionate about crafting purposeful, emotionally resonant experiences that not only look beautiful but also solve real business problems.
            </p>
             <p className="mt-4 text-lg text-gray-400">
              My approach is built on a foundation of strategic thinking and close collaboration. I partner with my clients to understand their world, challenge assumptions, and uncover the unique story that only they can tell. Together, we transform ideas into iconic brands.
            </p>
            <div className="mt-8 flex justify-center md:justify-start gap-4 flex-wrap">
              <a 
                href="/cv_en.pdf" 
                download="YasserMokhtari_CV_English.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-slate-800 rounded-full hover:bg-teal-600 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download CV (English)
              </a>
              <a 
                href="/cv_fr.pdf" 
                download="YasserMokhtari_CV_French.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-slate-800 rounded-full hover:bg-teal-600 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download CV (French)
              </a>
            </div>
            <div className="mt-6 flex justify-center md:justify-start gap-4 flex-wrap">
              <span className="py-2 px-4 bg-slate-800 text-white rounded-full text-sm">Brand Strategy</span>
              <span className="py-2 px-4 bg-slate-800 text-white rounded-full text-sm">Visual Identity</span>
              <span className="py-2 px-4 bg-slate-800 text-white rounded-full text-sm">UI/UX Design</span>
              <span className="py-2 px-4 bg-slate-800 text-white rounded-full text-sm">Art Direction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;