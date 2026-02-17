import React from "react";
import { motion } from "framer-motion";
import homepage from "../assets/images/Homepage.png";
import { FaUsers, FaChalkboardTeacher, FaCogs, FaShieldAlt, FaLaptop, FaArrowRight, FaArrowLeft } from "react-icons/fa";
import AiEthicsPreview from "./minicomponents/AiEthicsPreview";
import DriverTrainingPreview from "./minicomponents/DriverTrainingPreview";
import { Link } from "react-router-dom";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

const textVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  }
};

const buttonVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "backOut"
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const whyFhnc = [
  {
    title: "Community Empowerment",
    description: "We prioritize Indigenous inclusion and cultural respect in all training programs.",
    icon: <FaUsers className="text-blue-600 text-3xl" />
  },
  {
    title: "Industry Expertise",
    description: "Our trainers are experts in several areas like driver education and AI ethics with proven track records.",
    icon: <FaChalkboardTeacher className="text-blue-600 text-3xl" />
  },
  {
    title: "Customizable Training",
    description: "Programs tailored to meet organizational and individual learning goals.",
    icon: <FaCogs className="text-blue-600 text-3xl" />
  },
  {
    title: "Compliance & Innovation",
    description: "Stay ahead with training that balances innovation with regulatory compliance.",
    icon: <FaShieldAlt className="text-blue-600 text-3xl" />
  },
  {
    title: "Accessible Learning",
    description: "Offering flexible schedules, online options, and on-site training across Alberta.",
    icon: <FaLaptop className="text-blue-600 text-3xl" />
  }
];

const Home = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);

  const nextSlide = () => {
    setActiveIndex((prevIndex) => 
      prevIndex === whyFhnc.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setActiveIndex((prevIndex) => 
      prevIndex === 0 ? whyFhnc.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index) => {
    setActiveIndex(index);
  };

  React.useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.section 
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24" 
      id="home"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
        {/* Text content */}
        <div className="md:w-1/2 text-center md:text-left space-y-6">
          <motion.h1 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
            variants={textVariants}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-blue-600">
              Empowering Communities &{" "}
            </span>
            Businesses with Expert Training Programs
          </motion.h1>
          
          <motion.p 
            className="text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl"
            variants={textVariants}
          >
            First Nation Horizon Contracting empowers communities through expert 
            driver training programs tailored for both Indigenous and non-Indigenous 
            learners across Alberta.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            variants={containerVariants}
          >
            <Link to="/contact">
              <motion.button 
                type="button" 
                className="px-7 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-semibold tracking-tight-wide shadow-soft hover:shadow-soft-lg hover:from-blue-700 hover:to-blue-600 transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 group"
                variants={buttonVariants}
              >
                Contact Us
                <span className="ml-1.5 inline-block transition-transform group-hover:translate-x-0.5">→</span>
              </motion.button>
            </Link>
            <Link to="/programs">
              <motion.button 
                type="button" 
                className="px-7 py-3 rounded-xl border border-blue-200 bg-white/80 text-blue-700 font-semibold text-sm tracking-tight-wide hover:bg-blue-50/80 hover:border-blue-300 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                variants={buttonVariants}
              >
                Explore Programs
              </motion.button>
            </Link>
            
            {/* <motion.button 
              type="button" 
              className="px-8 py-3.5 border-2 border-blue-500 rounded-lg text-blue-600 font-medium hover:bg-blue-50 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              variants={buttonVariants}
            >
              Explore Our Courses
            </motion.button> */}
          </motion.div>

          {/* Trust indicators */}
          <motion.div 
            className="pt-6 flex flex-col sm:flex-row items-center gap-4 text-sm text-gray-500"
            variants={containerVariants}
          >
            <motion.div 
              className="flex items-center"
              variants={textVariants}
            >
              <svg className="w-5 h-5 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Certified Instructors
            </motion.div>
            <motion.div 
              className="flex items-center"
              variants={textVariants}
            >
              <svg className="w-5 h-5 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Cultural Sensitivity Training
            </motion.div>
          </motion.div>
        </div>

        {/* Image */}
        <motion.div 
          className="md:w-1/2 relative"
          variants={imageVariants}
        >
          <div className="relative before:absolute before:-inset-3 before:rounded-2xl before:bg-gradient-to-br before:from-blue-50/90 before:to-slate-50/80 before:-z-10">
            <motion.img 
              src={homepage} 
              alt="Driver training" 
              className="w-full h-auto rounded-2xl shadow-soft-xl object-cover ring-1 ring-black/5 transition-all duration-500 hover:shadow-soft-xl hover:ring-blue-200/50" 
              whileHover={{ scale: 1.01 }}
            />
          </div>
          <motion.div 
            className="absolute -bottom-4 -right-4 w-20 h-20 bg-blue-100 rounded-full opacity-40 -z-10"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, type: "spring", stiffness: 120 }}
          />
          <motion.div 
            className="absolute -top-4 -left-4 w-14 h-14 bg-blue-50 rounded-full opacity-60 -z-10"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, type: "spring", stiffness: 120 }}
          />
        </motion.div>
      </div>

      {/* Why Choose FHNC Section with Carousel */}
      <div className="mt-28 text-center">
        <div className="inline-flex items-center justify-center gap-3 mb-4">
          <div className="w-1.5 h-7 bg-gradient-to-b from-blue-600 to-blue-400 rounded-full"></div>
          <span className="section-label">
            Why Us?
          </span>
        </div>

        <motion.h2 
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight text-center mb-14"
          variants={textVariants}
        >
          Why Choose FHNC
        </motion.h2>

        {/* Mobile Carousel (hidden on md and up) */}
        <div className="md:hidden">
          <motion.div 
            className="relative overflow-hidden"
            variants={containerVariants}
          >
            {/* Carousel Track */}
            <div className="relative h-96">
              {whyFhnc.map((item, index) => (
                <motion.div
                  key={index}
                  className={`absolute inset-0 flex flex-col items-center justify-center p-8 transition-opacity duration-500 ${index === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                  initial="hidden"
                  whileInView="visible"
                  variants={cardVariants}
                >
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-8 max-w-md w-full text-center">
                    <div className="flex justify-center mb-6">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
                    <p className="text-gray-600 text-[15px] leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button 
              onClick={prevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur p-2.5 rounded-xl shadow-soft border border-gray-100 hover:bg-gray-50 transition-all z-20"
              aria-label="Previous slide"
            >
              <FaArrowLeft className="w-4 h-4 text-blue-600" />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur p-2.5 rounded-xl shadow-soft border border-gray-100 hover:bg-gray-50 transition-all z-20"
              aria-label="Next slide"
            >
              <FaArrowRight className="w-4 h-4 text-blue-600" />
            </button>

            <div className="flex justify-center mt-8 gap-2">
              {whyFhnc.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${index === activeIndex ? "w-6 bg-blue-600" : "w-1.5 bg-gray-300"}`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Grid layout for larger screens (hidden on mobile) */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {whyFhnc.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 shadow-soft p-6 hover:shadow-soft-lg hover:border-blue-50/80 transition-all duration-300"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              custom={index}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 [&>svg]:text-2xl">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
              </div>
              <p className="text-gray-600 text-[15px] leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ... (previous carousel/grid section code) ... */}

      {/* AI ethics preview */}
      <AiEthicsPreview />

      {/* Driver Training Preview */}
      <DriverTrainingPreview />

{/* Get Started Today! CTA Section */}
<motion.div 
  className="mt-28 rounded-2.5xl border border-blue-100/80 bg-gradient-to-br from-blue-50/90 to-slate-50/80 p-8 md:p-12 text-center shadow-inner-soft"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={containerVariants}
>
  <motion.h2 
    className="text-2xl md:text-3xl font-bold text-gray-900 mb-5"
    variants={textVariants}
  >
    Get Started Today
  </motion.h2>
  
  <motion.p 
    className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed"
    variants={textVariants}
  >
    Whether you want to empower your community with expert driver training or lead your organization towards responsible AI innovation, FHNC is your trusted partner.
  </motion.p>

  <motion.div 
    className="flex flex-col sm:flex-row gap-3 justify-center"
    variants={containerVariants}
  >
    <Link to="/contact">
      <motion.button 
        type="button" 
        className="px-7 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-semibold shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 group"
        variants={buttonVariants}
      >
        Contact Us
        <span className="ml-1.5 inline-block transition-transform group-hover:translate-x-0.5">→</span>
      </motion.button>
    </Link>
    <Link to="/programs">
      <motion.button 
        type="button" 
        className="px-7 py-3 rounded-xl border border-blue-200 bg-white/90 text-blue-700 font-semibold text-sm hover:bg-blue-50/90 hover:border-blue-300 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        variants={buttonVariants}
      >
        View All Programs
      </motion.button>
    </Link>
  </motion.div>
</motion.div>

 {/* This closes your main section */}
    </motion.section>
  );
};

export default Home;