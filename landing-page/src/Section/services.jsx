const Services = () => {
  const specializations = [
    {
      id: 1,
      name: "Reception",
      image: "/Images/Hero/services/reception.png",
    },
    {
      id: 2,
      name: "Engagement",
      image: "/Images/Hero/services/enganment.jpg",
    },
    {
      id: 3,
      name: "Lehenga",
      image: "/Images/Hero/services/lehenga.webp",
    },
    {
      id: 4,
      name: "Bridal Saree",
      image: "/Images/Hero/services/bridal-saaree.webp",
    },
    {
      id: 5,
      name: "Bridal Gown",
      image: "/Images/Hero/services/bridal-gown.jpg",
    },
    {
      id: 6,
      name: "Bridal Blouse",
      image: "/Images/Hero/services/Bridal-Blouse.webp",
    },
  ];

  return (
    <section className="w-full py-16 px-4 md:px-8 lg:px-16">
      <div className="w-full mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#B00614] font-bold text-center mb-12">
          Our Specializations
        </h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {specializations.map((item) => (
            <div
              key={item.id}
              className="relative group overflow-hidden aspect-[4/5] cursor-pointer"
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              
              {/* Black Transparent Overlay at Bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              
              {/* Text at Bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white text-xl text-center md:text-2xl font-semibold">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

