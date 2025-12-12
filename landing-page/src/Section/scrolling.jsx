const Scrolling = () => {
  const items = [
    "✔ Fully Custom Made",
    "✔ Premium Fabric & Zari Work",
    "✔ Bridal Specialists"
  ];

  return (
    <section 
      className="w-full overflow-hidden"
      style={{ backgroundColor: '#B00614' }}
    >
      <div className="relative flex items-center py-2">
        {/* Infinite scroll container */}
        <div className="flex scroll-animation whitespace-nowrap will-change-transform">
          {/* First set of items */}
          {items.map((item, index) => (
            <div
              key={`first-${index}`}
              className="inline-flex items-center mx-8 text-white text-lg md:text-xl font-medium flex-shrink-0"
            >
              {item}
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {items.map((item, index) => (
            <div
              key={`second-${index}`}
              className="inline-flex items-center mx-8 text-white text-lg md:text-xl font-medium flex-shrink-0"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Scrolling;

