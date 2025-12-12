const Hero = () => {
  return (
    <section className="relative w-full max-w-none">
      {/* Desktop Image */}
      <img
        src="/Images/Hero/hero-desktop.webp"
        alt="Hero"
        className="hidden md:block w-full h-auto object-cover block"
      />
      
      {/* Mobile Image */}
      <img
        src="/Images/Hero/hero-phone.webp"
        alt="Hero"
        className="block md:hidden w-full h-auto object-cover block"
      />
    </section>
  );
};

export default Hero;

