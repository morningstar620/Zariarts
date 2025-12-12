import Header from '../Layout/header';
import Footer from '../Layout/footer';
import Hero from '../Section/hero';
import Scrolling from '../Section/scrolling';
import Services from '../Section/services';
import Featured from '../Section/featured';
import Process from '../Section/process';
import WhyChoose from '../Section/whychoose';
import Testimonial from '../Section/testimonial';
import ContactSection from '../Section/contact-section';

const Home = () => {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-16 md:pt-20">
        <div className="w-full">
          <div id="home">
            <Hero />
          </div>
          <Scrolling />
          <div id="services">
            <Services />
          </div>
          <div id="featured">
            <Featured />
          </div>
          <div id="process">
            <Process />
          </div>
          <WhyChoose />
          <div id="testimonials">
            <Testimonial />
          </div>
          <div id="contact">
            <ContactSection />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;

