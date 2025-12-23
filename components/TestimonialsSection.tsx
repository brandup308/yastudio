import React, { useState, useEffect } from 'react';

interface Testimonial {
    quote: string;
    name: string;
    company: string;
    image: string;
}

const TestimonialsSection: React.FC = () => {
    const testimonials: Testimonial[] = [
        {
            quote: "Great experience! Yasser was very cooperative and pleasant to work with throughout the process. He patiently handled multiple revisions until I was completely satisfied with the final logo. Highly recommended!",
            name: "Zeina",
            company: "CEO, Grabs Egypt",
            image: "/grabs.jpg"
        },
        {
            quote: "Yasser didn't just design a logo; he built our entire visual system. He's a brilliant designer who strategically translated our mission into a powerful brand. We couldn't be happier with the result.",
            name: "Ghizlane A.",
            company: "Founder, Uniform Kuwait",
            image: "/un.png"
        },
        {
            quote: "An absolute professional from start to finish. Yasser understood our vision perfectly and delivered a brand that truly stands out.",
            name: "Zain Amjad",
            company: "Founder of Yolove",
            image: "/yolove.jpg"
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState<'next' | 'prev'>('next');

    const goToSlide = (index: number) => {
        if (index > currentIndex) setDirection('next');
        if (index < currentIndex) setDirection('prev');
        setCurrentIndex(index % testimonials.length);
    };

    const goToNext = () => {
        setDirection('next');
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    };

    const goToPrev = () => {
        setDirection('prev');
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
    };

    // Auto-slide every 10 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setDirection('next');
            setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [testimonials.length]);

  return (
    <section id="testimonials" className="w-full py-16 md:py-24 px-8 bg-slate-800/20">
      <div className="w-full max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tighter text-white text-center mb-12 md:mb-16">What Clients Say</h2>
        
        <style>{`
          @keyframes slideInNext {
            from {
              opacity: 0;
              transform: translateX(50px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes slideInPrev {
            from {
              opacity: 0;
              transform: translateX(-50px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          .slide-animation {
            animation: ${direction === 'next' ? 'slideInNext' : 'slideInPrev'} 0.5s ease-out forwards;
          }
          
          .profile-image-animation {
            animation: profilePop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          }
          
          @keyframes profilePop {
            0% {
              transform: scale(0.95);
              opacity: 0;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}</style>

        <div className="slide-animation">
          <div className="lg:flex lg:items-center gap-12">
            {/* Image Side */}
            <div className="lg:w-1/2 w-full">
              <img 
                src={testimonials[currentIndex].image}
                alt={testimonials[currentIndex].name}
                className="object-cover object-center w-full h-96 rounded-lg lg:h-[36rem] profile-image-animation shadow-2xl"
              />
            </div>

            {/* Content Side */}
            <div className="mt-8 lg:w-1/2 lg:mt-0">
              {/* Quote Mark */}
              <p className="text-6xl font-bold text-teal-500">"</p>



              {/* Full Quote */}
              <p className="max-w-lg mt-6 text-gray-400 text-base leading-relaxed">
                {testimonials[currentIndex].quote}
              </p>

              {/* Name and Title */}
              <h3 className="mt-6 text-lg font-semibold text-teal-400">
                {testimonials[currentIndex].name}
              </h3>
              <p className="text-gray-500 text-sm md:text-base">
                {testimonials[currentIndex].company}
              </p>

              {/* Star Rating */}
              <div className="flex items-center gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-12 lg:justify-start">
                <button
                  onClick={goToPrev}
                  title="Previous testimonial"
                  className="p-2 text-gray-400 transition-all duration-300 border border-gray-600 rounded-full hover:bg-slate-700 hover:text-teal-400 hover:border-teal-400"
                  aria-label="Previous testimonial"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <button
                  onClick={goToNext}
                  title="Next testimonial"
                  className="p-2 text-gray-400 transition-all duration-300 border border-gray-600 rounded-full hover:bg-slate-700 hover:text-teal-400 hover:border-teal-400 lg:mx-6"
                  aria-label="Next testimonial"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-3 rounded-full transition-all duration-500 ${
                index === currentIndex 
                  ? 'bg-teal-500 w-8 scale-100' 
                  : 'bg-gray-600 w-3 hover:bg-gray-500 hover:scale-110'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;