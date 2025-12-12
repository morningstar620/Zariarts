const Testimonial = () => {
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      image: "/Images/Hero/hero-desktop.webp", // Replace with actual bride image
      testimonial: "Zariarts made my dream wedding dress come true! The attention to detail and craftsmanship was exceptional. I felt like a princess on my special day.",
      rating: 5,
    },
    {
      id: 2,
      name: "Ananya Reddy",
      image: "/Images/Hero/hero-desktop.webp", // Replace with actual bride image
      testimonial: "The team at Zariarts understood my vision perfectly. My lehenga was absolutely stunning, and the fitting process was seamless. Highly recommend!",
      rating: 5,
    },
    {
      id: 3,
      name: "Kavya Patel",
      image: "/Images/Hero/hero-desktop.webp", // Replace with actual bride image
      testimonial: "From consultation to final delivery, the service was outstanding. My bridal saree was beautifully crafted with exquisite zari work. Thank you for making my day perfect!",
      rating: 5,
    },
  ];

  const StarRating = ({ rating }) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, index) => (
          <svg
            key={index}
            className={`w-5 h-5 ${
              index < rating ? "text-yellow-400" : "text-gray-300"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <section className="w-full py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="w-full max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#B00614] font-bold text-center mb-12">
          Brides Who Trusted Us
        </h2>

        <div className="flex overflow-x-auto gap-6 md:gap-8 scrollbar-hide md:grid md:grid-cols-2 lg:grid-cols-3 pb-4 md:pb-0">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-lg shadow-lg p-6 md:p-8 hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex-shrink-0 w-[85%] md:w-auto"
            >
              {/* Bride Image */}
              <div className="flex justify-center mb-4">
                <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden ring-4 ring-[#B00614]/10">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Star Rating */}
              <div className="flex justify-center mb-4">
                <StarRating rating={testimonial.rating} />
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 text-center text-sm md:text-base leading-relaxed mb-4 min-h-[80px]">
                "{testimonial.testimonial}"
              </p>

              {/* Name */}
              <div className="text-center">
                <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                  {testimonial.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;

