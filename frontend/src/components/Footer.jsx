import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Linkedin, Twitter, Facebook } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#1e3a8a] text-white" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-[#0099ff] rounded-full opacity-80"></div>
                <div className="absolute inset-1 bg-[#8e44ad] rounded-full opacity-60 transform translate-x-0.5"></div>
                <div className="absolute inset-1.5 bg-[#2ecc71] rounded-full opacity-70 transform -translate-y-0.5"></div>
              </div>
              <span className="font-bold text-lg tracking-tight">
                Radhya<span className="text-[#0099ff]">Tech</span>
              </span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Empowering businesses with the right talent and technology solutions. 
              From Sweden to India, connecting ambition with achievement.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-[#0099ff] transition-colors" data-testid="social-linkedin">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-[#0099ff] transition-colors" data-testid="social-twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-[#0099ff] transition-colors" data-testid="social-facebook">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-slate-300 hover:text-white transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/about#leadership" className="text-slate-300 hover:text-white transition-colors text-sm">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-slate-300 hover:text-white transition-colors text-sm">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 hover:text-white transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/services#tech" className="text-slate-300 hover:text-white transition-colors text-sm">
                  Technology Consulting
                </Link>
              </li>
              <li>
                <Link to="/services#staffing" className="text-slate-300 hover:text-white transition-colors text-sm">
                  Corporate Staffing
                </Link>
              </li>
              <li>
                <Link to="/services#education" className="text-slate-300 hover:text-white transition-colors text-sm">
                  Education & Training
                </Link>
              </li>
              <li>
                <Link to="/services#academia" className="text-slate-300 hover:text-white transition-colors text-sm">
                  Industry-Academia
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0099ff] mt-0.5 flex-shrink-0" />
                <span className="text-slate-300 text-sm">
                  Sweden Office<br />
                  Helsingborg, Sweden
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#2ecc71] mt-0.5 flex-shrink-0" />
                <span className="text-slate-300 text-sm">
                  India Office<br />
                  Tech Hub, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#8e44ad] flex-shrink-0" />
                <a href="mailto:contact@radhyatech.com" className="text-slate-300 hover:text-white transition-colors text-sm">
                  contact@radhyatech.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} Radhya Tech Solutions. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-slate-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-slate-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
