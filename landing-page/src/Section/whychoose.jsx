const WhyChoose = () => {
  const reasons = [
    {
      id: 1,
      title: "Expert Craftsmanship",
      description: "Years of experience in creating exquisite bridal wear with attention to every detail.",
    },
    {
      id: 2,
      title: "Premium Quality Materials",
      description: "We source only the finest fabrics, zari work, and embellishments for your special day.",
    },
    {
      id: 3,
      title: "Customized Designs",
      description: "Every piece is tailored to your unique style, measurements, and vision.",
    },
    {
      id: 4,
      title: "Personalized Service",
      description: "Dedicated consultation and fitting sessions to ensure your complete satisfaction.",
    },
  ];

  return (
    <section className="w-full py-5 md:py-5 px-4 md:px-8 bg-white">
      <div className="w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Column - Image */}
          <div className="order-2 lg:order-1">
            <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-lg overflow-hidden shadow-lg">
              <img
                src="/Images/Hero/whychose.jpg"
                alt="Why Choose Us"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column - Text */}
          <div className="order-1 lg:order-2 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#B00614] font-bold mb-6 md:mb-8">
              Why Choose Us
            </h2>
            <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
              Experience the perfect blend of traditional craftsmanship and modern elegance. 
              We are committed to making your special day unforgettable with our exceptional 
              bridal wear collection.
            </p>
            
            <div className="space-y-6">
              {reasons.map((reason) => (
                <div key={reason.id} className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 mt-1 mr-4">
                    <svg
                      className="w-6 h-6 text-[#B00614]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;

