import { useState, useRef, useEffect } from 'react';

const processSteps = [
  {
    id: 1,
    title: "Consultation & Concept",
    description: "Personalized consultation to understand your vision and conceptualize your dream outfit.",
    image: "/Images/Hero/process/booking.png",
  },
  {
    id: 2,
    title: "Design & Fabric Selection",
    description: "Detailed sketches and premium fabric selection with zari work and embellishments.",
    image: "/Images/Hero/process/fabric.png",
  },
  {
    id: 3,
    title: "Trial & Precision Fitting",
    description: "Multiple fitting sessions for perfect measurements and flawless fit.",
    image: "/Images/Hero/process/fitting.png",
  },
  {
    id: 4,
    title: "Final Luxury Delivery",
    description: "Carefully finished with premium zari work and delivered in luxury packaging.",
    image: "/Images/Hero/process/final.png",
  },
];

const Process = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef(null);
  const stepRefs = useRef([]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const containerWidth = container.offsetWidth;
      const scrollLeft = container.scrollLeft;
      const cardWidth = containerWidth * 0.85 + 24; // 85% width + gap
      const currentIndex = Math.round(scrollLeft / cardWidth);
      setActiveIndex(Math.min(currentIndex, processSteps.length - 1));
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToStep = (index) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const containerWidth = container.offsetWidth;
    const cardWidth = containerWidth * 0.85 + 24; // 85% width + gap
    const scrollPosition = index * cardWidth;
    
    container.scrollTo({
      left: scrollPosition,
      behavior: 'smooth',
    });
  };

  return (
    <section className="w-full py-5 md:py-5 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#B00614] font-bold text-center mb-12 md:mb-16">
          Our Custom Bridal Process
        </h2>
        
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-6 md:gap-8 scrollbar-hide md:grid md:grid-cols-2 lg:grid-cols-4 pb-4 md:pb-0"
        >
          {processSteps.map((step, index) => (
            <div
              key={step.id}
              ref={(el) => (stepRefs.current[index] = el)}
              className="flex flex-col items-center text-center p-6 rounded-lg flex-shrink-0 w-[85%] md:w-auto"
            >
              <div className="mb-4 w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-contain transition-transform duration-300 hover:scale-110"
                />
              </div>
              <p className="text-sm md:text-base font-medium text-gray-500 mb-2">
                Step {step.id}
              </p>
              <h3 className="text-xl md:text-2xl font-semibold text-[#B00614] mb-3">
                {step.title}
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Pagination Dots - Only visible on mobile */}
        <div className="flex justify-center gap-2 mt-6 md:hidden">
          {processSteps.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToStep(index)}
              className={`transition-all duration-300 rounded-full ${
                activeIndex === index
                  ? 'w-8 h-2 bg-[#B00614]'
                  : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to step ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;

