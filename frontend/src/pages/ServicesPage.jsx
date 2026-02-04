import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Users, 
  GraduationCap, 
  Building2, 
  Cloud, 
  Cog, 
  LineChart, 
  Search, 
  UserCheck, 
  BookOpen, 
  Globe2, 
  Microscope, 
  Handshake,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

export const ServicesPage = () => {
  return (
    <div className="min-h-screen pt-20" data-testid="services-page">
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-gradient-hero" data-testid="services-hero">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-[#0099ff] font-semibold text-sm uppercase tracking-wider">What We Offer</span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#1e3a8a] mt-4 mb-6">
              Tailored Solutions for Every Stage of Growth
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              From technology consulting to workforce solutions, we provide comprehensive services 
              designed to help your business thrive in today's competitive landscape.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Technology Consulting */}
      <section id="tech" className="py-20 lg:py-28 bg-white" data-testid="service-section-tech">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row gap-12 lg:gap-16"
          >
            <div className="lg:w-1/3">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 bg-[#0099ff]/15">
                <Code className="w-8 h-8 text-[#0099ff]" />
              </div>
              <h2 className="text-3xl font-bold text-[#1e3a8a] mb-4">Technology Consulting</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Leveraging cutting-edge technology to drive business efficiency and growth.
              </p>
            </div>

            <div className="lg:w-2/3 grid md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-[#0099ff]/10">
                  <Cloud className="w-6 h-6 text-[#0099ff]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1e3a8a] mb-2">Digital Transformation</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Leveraging AI, Cloud, and Automation to drive business efficiency.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-[#0099ff]/10">
                  <Cog className="w-6 h-6 text-[#0099ff]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1e3a8a] mb-2">Custom Software Solutions</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Developing rigorously tested software tailored to your specific industry needs.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-[#0099ff]/10">
                  <LineChart className="w-6 h-6 text-[#0099ff]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1e3a8a] mb-2">Project Management</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Rigorous agile methodologies to ensure your projects are delivered on time.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Corporate Staffing */}
      <section id="staffing" className="py-20 lg:py-28 bg-[#f8fafc]" data-testid="service-section-staffing">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row gap-12 lg:gap-16"
          >
            <div className="lg:w-1/3">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 bg-[#8e44ad]/15">
                <Users className="w-8 h-8 text-[#8e44ad]" />
              </div>
              <h2 className="text-3xl font-bold text-[#1e3a8a] mb-4">Corporate Staffing & Recruitment</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Connecting top talent with leading organizations across the globe.
              </p>
            </div>

            <div className="lg:w-2/3 grid md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-[#8e44ad]/10">
                  <UserCheck className="w-6 h-6 text-[#8e44ad]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1e3a8a] mb-2">Agile Workforce Solutions</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Flexible staffing that adapts to your project cycles - on-site, hybrid, or remote.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-[#8e44ad]/10">
                  <Search className="w-6 h-6 text-[#8e44ad]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1e3a8a] mb-2">Executive Search</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Identifying and securing top-tier leadership talent for your organization.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-[#8e44ad]/10">
                  <Building2 className="w-6 h-6 text-[#8e44ad]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1e3a8a] mb-2">RPO Services</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Managing your entire recruitment function to lower cost and increase quality.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-20 lg:py-28 bg-white" data-testid="service-section-education">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row gap-12 lg:gap-16"
          >
            <div className="lg:w-1/3">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 bg-[#2ecc71]/15">
                <GraduationCap className="w-8 h-8 text-[#2ecc71]" />
              </div>
              <h2 className="text-3xl font-bold text-[#1e3a8a] mb-4">Education & Skill Development</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Empowering individuals and teams with knowledge and skills for the future.
              </p>
            </div>

            <div className="lg:w-2/3 grid md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-[#2ecc71]/10">
                  <BookOpen className="w-6 h-6 text-[#2ecc71]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1e3a8a] mb-2">Corporate Training</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Upskilling teams in emerging technologies like AI, Data Science, and AWS.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-[#2ecc71]/10">
                  <Globe2 className="w-6 h-6 text-[#2ecc71]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1e3a8a] mb-2">Overseas Education Consulting</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Guiding students in navigating global education opportunities.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Industry-Academia */}
      <section id="academia" className="py-20 lg:py-28 bg-[#f8fafc]" data-testid="service-section-academia">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row gap-12 lg:gap-16"
          >
            <div className="lg:w-1/3">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 bg-[#1e3a8a]/15">
                <Building2 className="w-8 h-8 text-[#1e3a8a]" />
              </div>
              <h2 className="text-3xl font-bold text-[#1e3a8a] mb-4">Industry-Academia Collaboration</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Bridging the gap between academic research and industrial application.
              </p>
            </div>

            <div className="lg:w-2/3 grid md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-[#1e3a8a]/10">
                  <Microscope className="w-6 h-6 text-[#1e3a8a]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1e3a8a] mb-2">Innovation Labs</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Setting up joint research centers for real-world industry problems.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-[#1e3a8a]/10">
                  <Handshake className="w-6 h-6 text-[#1e3a8a]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1e3a8a] mb-2">Placement & Internship Support</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Connecting Academic Institutions with Industries for student placements.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-[#1e3a8a]/10">
                  <Users className="w-6 h-6 text-[#1e3a8a]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1e3a8a] mb-2">Faculty Exchange Programs</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Facilitating knowledge transfer between international universities.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-[#1e3a8a]" data-testid="services-cta">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Need a Custom Solution?
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
              Every business is unique. Let's discuss your specific needs and create a 
              tailored solution that drives results.
            </p>
            <Link to="/contact">
              <Button 
                className="bg-[#0099ff] hover:bg-[#007acc] text-white rounded-full px-8 py-6 text-base font-medium transition-transform hover:scale-105"
                data-testid="services-cta-button"
              >
                Let's Talk
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
