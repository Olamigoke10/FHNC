import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={logo} alt="FNHC Logo" className="h-11 w-auto" />
              <span className="text-xl font-bold tracking-tight">FNHC</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering Indigenous communities through comprehensive driver training and leadership development.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/programs" className="text-gray-400 hover:text-white transition-colors">Programs</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/register" className="text-gray-400 hover:text-white transition-colors">Registration</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-lg font-semibold mb-4">AI & Leadership Courses</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/ai-ethics" className="text-gray-400 hover:text-white transition-colors">AI Ethics Training</Link></li>
              <li><Link to="/leadership" className="text-gray-400 hover:text-white transition-colors">Indigenous Leadership</Link></li>
              <li><Link to="/programs" className="text-gray-400 hover:text-white transition-colors">All Programs</Link></li>
            </ul>
          </div>

          {/* Driver Training Courses */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Driver Training Courses</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/driver-training" className="text-gray-400 hover:text-white transition-colors">Class 3 Driver Training</Link></li>
              <li><Link to="/driver-training" className="text-gray-400 hover:text-white transition-colors">Class 5 Driver Training</Link></li>
              <li><Link to="/driver-training" className="text-gray-400 hover:text-white transition-colors">Air Brakes Certification</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-sm">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="flex-shrink-0 mt-1 mr-3 text-blue-400" size={18} />
                <address className="text-gray-400 not-italic">
                  Building 57, <br />
                  Alison Bay Fort Chipewyan<br />
                  TOP101 <br />
                </address>
              </div>
              <div className="flex items-center">
                <Phone className="flex-shrink-0 mr-3 text-blue-400" size={18} />
                <a href="tel:780-804-0718" className="text-gray-400 hover:text-white transition-colors">780-804-0718</a>
              </div>
              <div className="flex items-center">
                <Mail className="flex-shrink-0 mr-3 text-blue-400" size={18} />
                <a href="mailto:operations@firstnationcontracting.biz" className="text-gray-400 hover:text-white transition-colors break-all">operations@firstnationcontracting.biz</a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} First Nations Horizon Contracting. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;