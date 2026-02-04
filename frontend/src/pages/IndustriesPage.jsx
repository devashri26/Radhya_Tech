import React from 'react';
import { motion } from 'framer-motion';
import { 
  Monitor, 
  Cpu, 
  GraduationCap, 
  Radio, 
  Briefcase, 
  ArrowRight,
  Cloud,
  Shield,
  Cog,
  Microscope,
  Users,
  LineChart
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

const industries = [
  {
    icon: Monitor,
    color: '#0099ff',
    title: 'Information Technology',
    description: 'Software development, Web development, Cloud infrastructure, and Cybersecurity.',
    tags: ['Software Dev', 'Web Dev', 'Cloud', 'Security'],
    features: [Cloud, Shield, Monitor],
  },
  {
    icon: Cpu,
    color: '#8e44ad',
    title: 'Engineering & Manufacturing',
    description: 'R&D support, automation engineers, and VLSI design.',
    tags: ['R&D', 'Automation', 'VLSI Design'],
    features: [Cog, Cpu, LineChart],
  },
  {
    icon: GraduationCap,
    color: '#2ecc71',
    title: 'Academic & Research',
    description: 'Universities, vocational training centers, and research labs.',
    tags: ['Universities', 'Training', 'Research'],
    features: [GraduationCap, Microscope, Users],
  },
  {
    icon: Radio,
    color: '#1e3a8a',
    title: 'Telecommunications',
    description: 'Network engineering and infrastructure projects.',
    tags: ['Network', 'Infrastructure', '5G'],
    features: [Radio, Cloud, Shield],
  },
  {
    icon: Briefcase,
    color: '#0099ff',
    title: 'Professional Services',
    description: 'HR consultancy, business process automation, and strategy.',
    tags: ['HR', 'BPA', 'Strategy'],
    features: [Briefcase, Users, LineChart],
  },
];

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
            {industries.map((industry, index) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group"
                data-testid={`industry-card-${index}`}
              >
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${industry.color}15` }}
                >
                  <industry.icon className="w-8 h-8" style={{ color: industry.color }} />
                </div>
                <h3 className="text-xl font-bold text-[#1e3a8a] mb-3">
                  {industry.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {industry.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {industry.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="text-xs font-medium px-3 py-1 rounded-full"
                      style={{ 
                        backgroundColor: `${industry.color}10`, 
                        color: industry.color 
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 pt-4 border-t border-slate-100">
                  {industry.features.map((FeatureIcon, i) => (
                    <div 
                      key={i}
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${industry.color}08` }}
                    >
                      <FeatureIcon className="w-4 h-4 text-slate-400" />
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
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
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-4">
              Our Global Impact
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Numbers that reflect our commitment to excellence and growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { value: '15+', label: 'Years Experience', color: '#0099ff' },
              { value: '50+', label: 'Happy Clients', color: '#8e44ad' },
              { value: '200+', label: 'Projects Delivered', color: '#2ecc71' },
              { value: '2', label: 'Global Offices', color: '#1e3a8a' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
                data-testid={`stat-${index}`}
              >
                <p 
                  className="text-5xl font-bold mb-2"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </p>
                <p className="text-slate-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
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
