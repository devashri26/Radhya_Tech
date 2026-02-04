import React from 'react';
import { motion } from 'framer-motion';
import { 
  Monitor, 
  Cpu, 
  GraduationCap, 
  Radio, 
  Briefcase, 
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

export const IndustriesPage = () => {
  return (
    <div className="min-h-screen pt-20" data-testid="industries-page">
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-gradient-hero" data-testid="industries-hero">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-[#0099ff] font-semibold text-sm uppercase tracking-wider">Industries We Serve</span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#1e3a8a] mt-4 mb-6">
              Expertise Across Diverse Sectors
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              We tailor our approach to meet the unique demands of fast-evolving industries, 
              bringing specialized knowledge and experience to every engagement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 lg:py-28 bg-white" data-testid="industries-grid">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* IT */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group"
              data-testid="industry-card-0"
            >
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform bg-[#0099ff]/15">
                <Monitor className="w-8 h-8 text-[#0099ff]" />
              </div>
              <h3 className="text-xl font-bold text-[#1e3a8a] mb-3">Information Technology</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Software development, Web development, Cloud infrastructure, and Cybersecurity.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#0099ff]/10 text-[#0099ff]">Software Dev</span>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#0099ff]/10 text-[#0099ff]">Cloud</span>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#0099ff]/10 text-[#0099ff]">Security</span>
              </div>
            </motion.div>

            {/* Engineering */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group"
              data-testid="industry-card-1"
            >
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform bg-[#8e44ad]/15">
                <Cpu className="w-8 h-8 text-[#8e44ad]" />
              </div>
              <h3 className="text-xl font-bold text-[#1e3a8a] mb-3">Engineering & Manufacturing</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                R&D support, automation engineers, and VLSI design.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#8e44ad]/10 text-[#8e44ad]">R&D</span>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#8e44ad]/10 text-[#8e44ad]">Automation</span>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#8e44ad]/10 text-[#8e44ad]">VLSI</span>
              </div>
            </motion.div>

            {/* Academic */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group"
              data-testid="industry-card-2"
            >
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform bg-[#2ecc71]/15">
                <GraduationCap className="w-8 h-8 text-[#2ecc71]" />
              </div>
              <h3 className="text-xl font-bold text-[#1e3a8a] mb-3">Academic & Research</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Universities, vocational training centers, and research labs.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#2ecc71]/10 text-[#2ecc71]">Universities</span>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#2ecc71]/10 text-[#2ecc71]">Training</span>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#2ecc71]/10 text-[#2ecc71]">Research</span>
              </div>
            </motion.div>

            {/* Telecom */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group"
              data-testid="industry-card-3"
            >
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform bg-[#1e3a8a]/15">
                <Radio className="w-8 h-8 text-[#1e3a8a]" />
              </div>
              <h3 className="text-xl font-bold text-[#1e3a8a] mb-3">Telecommunications</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Network engineering and infrastructure projects.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#1e3a8a]/10 text-[#1e3a8a]">Network</span>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#1e3a8a]/10 text-[#1e3a8a]">Infrastructure</span>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#1e3a8a]/10 text-[#1e3a8a]">5G</span>
              </div>
            </motion.div>

            {/* Professional Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group"
              data-testid="industry-card-4"
            >
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform bg-[#0099ff]/15">
                <Briefcase className="w-8 h-8 text-[#0099ff]" />
              </div>
              <h3 className="text-xl font-bold text-[#1e3a8a] mb-3">Professional Services</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                HR consultancy, business process automation, and strategy.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#0099ff]/10 text-[#0099ff]">HR</span>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#0099ff]/10 text-[#0099ff]">BPA</span>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#0099ff]/10 text-[#0099ff]">Strategy</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 lg:py-28 bg-[#f8fafc]" data-testid="industries-stats">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-4">Our Global Impact</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Numbers that reflect our commitment to excellence and growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
              data-testid="stat-0"
            >
              <p className="text-5xl font-bold mb-2 text-[#0099ff]">15+</p>
              <p className="text-slate-600 font-medium">Years Experience</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
              data-testid="stat-1"
            >
              <p className="text-5xl font-bold mb-2 text-[#8e44ad]">50+</p>
              <p className="text-slate-600 font-medium">Happy Clients</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
              data-testid="stat-2"
            >
              <p className="text-5xl font-bold mb-2 text-[#2ecc71]">200+</p>
              <p className="text-slate-600 font-medium">Projects Delivered</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
              data-testid="stat-3"
            >
              <p className="text-5xl font-bold mb-2 text-[#1e3a8a]">2</p>
              <p className="text-slate-600 font-medium">Global Offices</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-[#1e3a8a]" data-testid="industries-cta">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Don't See Your Industry?
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
              Our expertise extends beyond these sectors. Contact us to discuss 
              how we can support your specific industry needs.
            </p>
            <Link to="/contact">
              <Button 
                className="bg-[#0099ff] hover:bg-[#007acc] text-white rounded-full px-8 py-6 text-base font-medium transition-transform hover:scale-105"
                data-testid="industries-cta-button"
              >
                Get in Touch
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default IndustriesPage;
