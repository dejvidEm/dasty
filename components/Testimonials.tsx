/**
 * Testimonials Component
 * 
 * Customer testimonials carousel/slider.
 * Features:
 * - Swiper.js carousel for smooth sliding
 * - Navigation arrows for manual control
 * - Multiple testimonial cards with quotes
 * - Displays customer name and profession
 * - Responsive design
 */

// Swiper React components for carousel functionality
import { Swiper, SwiperSlide } from "swiper/react";

// Swiper CSS styles (required for carousel to work properly)
import "swiper/css";
import "swiper/css/navigation";

// Swiper modules - Navigation enables prev/next arrow buttons, Autoplay for auto-slide
import { Navigation, Autoplay } from "swiper/modules";

// React Icons - Quote icon for testimonials
import { IoMdQuote } from "react-icons/io";

// Testimonials data - Customer reviews
const testimonials = [
  {
    message:
      "Káva tu je absolútne skvelá! Baristi vedia, čo robia, a atmosféra je ideálna na prácu aj na relax.",
    name: "Alice Johnsonová",
    profession: "grafická dizajnérka",
  },
  {
    message:
      "Do tejto kaviarne chodím rada. Pečivo je vždy čerstvé a personál je neuveriteľne príjemný. Na stretnutia chodím sem najradšej.",
    name: "Michael Lee",
    profession: "spisovateľ na voľnej nohe",
  },
  {
    message:
      "Skrytý klenot! Interiér je útulný a menu má veľkú rozmanitosť. Chai latte musíte skúsiť!",
    name: "Samantha Greenová",
    profession: "marketingová špecialistka",
  },
];

const Testimonials = () => {
  return (
    <section className="min-h-[60vh] py-8 xl:min-h-[70vh] xl:py-0">
      <div className="container mx-auto flex h-full min-h-0 max-w-5xl items-center px-4">
        {/* Swiper Carousel Component */}
        {/* navigation={true}: Shows prev/next arrow buttons */}
        {/* modules={[Navigation]}: Enables navigation functionality */}
        <Swiper
          autoHeight
          breakpoints={{
            768: {
              autoHeight: false,
            },
          }}
          navigation={true}
          modules={[Navigation, Autoplay]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="testimonials-swiper w-full md:h-[400px]"
        >
          {testimonials.map((person, index) => (
            // Each testimonial is a slide
            <SwiperSlide key={index} className="w-full h-full">
              <div className="flex h-full items-center justify-center py-6 xl:py-8">
                <div className="w-full max-w-3xl px-6 py-10 sm:px-10 sm:py-12 xl:px-12">
                  {/* Quote Icon - Large, centered */}
                  <IoMdQuote className="mx-auto mb-8 text-5xl text-accent sm:text-6xl sm:mb-10" aria-hidden />

                  {/* Testimonial Message */}
                  <p className="mb-8 text-center font-secondary text-lg text-primary sm:text-xl md:text-2xl">
                    {person.message}
                  </p>

                  {/* Customer Information */}
                  <div className="text-center">
                    <p className="mb-1 text-lg font-bold sm:text-xl">{person.name}</p>
                    <p className="text-secondary">{person.profession}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
