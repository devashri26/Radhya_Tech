import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Users, Shield, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';

const features = [
  {
    icon: Users,
    title: 'End-to-End Staffing',
    description: 'From sourcing highly skilled engineers to managing executive hiring, we handle the entire lifecycle.',
  },
  {
    icon: Globe,
    title: 'Cross-Border Innovation',
    description: 'We facilitate Joint Research Labs and Faculty Exchanges, bringing innovation culture to academic rigor.',
  },
  {
    icon: Shield,
    title: 'Compliance & Quality',
    description: 'Adhering to the highest regulatory norms (EU & Indian standards) for uncompromised quality and trust.',
  },
];

export const HomePage = () => {
  return (
    <div className="min-h-screen" data-testid="home-page">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden pt-20" data-testid="hero-section">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-0 w-96 h-96 bg-[#0099ff]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-0 w-80 h-80 bg-[#8e44ad]/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-[#2ecc71]/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1e3a8a] leading-tight tracking-tight mb-6">
                Empowering Innovation,{' '}
                <span className="text-[#0099ff]">Bridging Talent</span>,{' '}
                and Scaling Global Success
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                We combine global insights with local expertise to deliver agile workforce solutions 
                and cutting-edge technology consulting. From the heart of Sweden to the tech hubs of India, 
                Radhya Tech Solutions connects ambition with achievement.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/services">
                  <Button 
                    className="bg-[#0099ff] hover:bg-[#007acc] text-white rounded-full px-8 py-6 text-base font-medium transition-transform hover:scale-105"
                    data-testid="hero-cta-primary"
                  >
                    Explore Our Solutions
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button 
                    variant="outline"
                    className="border-[#1e3a8a]/20 text-[#1e3a8a] hover:bg-slate-50 rounded-full px-8 py-6 text-base font-medium transition-transform hover:scale-105"
                    data-testid="hero-cta-secondary"
                  >
                    Partner With Us
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                  alt="Modern team collaboration"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/20 to-transparent"></div>
              </div>
              {/* Floating stats card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-lg border border-slate-100"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#2ecc71]/10 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-[#2ecc71]" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#1e3a8a]">15+</p>
                    <p className="text-sm text-slate-500">Years Experience</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 lg:py-28 bg-white" data-testid="introduction-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-[#0099ff] font-semibold text-sm uppercase tracking-wider">The Radhya Tech Solutions Advantage</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mt-4 mb-6">
              Global Reach, Local Expertise
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              In a competitive talent landscape, we bridge the gap between Europe and India's growing demand 
              for specialized skills and the global supply of qualified professionals. Whether you are a startup 
              needing a lean team or an enterprise managing large-scale digital transformation, Radhya Tech Solutions 
              provides compliant, scalable, and high-quality solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 lg:py-28 bg-[#f8fafc]" data-testid="why-choose-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-4">
              Why Choose Us?
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              We deliver exceptional value through expertise, innovation, and unwavering commitment to quality.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
                data-testid={`feature-card-${index}`}
              >
                <div className="w-14 h-14 bg-[#0099ff]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#0099ff]/20 transition-colors">
                  <feature.icon className="w-7 h-7 text-[#0099ff]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1e3a8a] mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-20 lg:py-28 bg-white" data-testid="process-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-[#8e44ad] font-semibold text-sm uppercase tracking-wider">Our Process</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mt-4 mb-4">
              From Consultation to Execution
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Discovery', description: 'We start by understanding your specific goals, culture, and technical requirements.', color: '#0099ff' },
              { step: '02', title: 'Strategy', description: 'Our experts design a tailored solution—whether it\'s a recruitment plan or a digital transformation roadmap.', color: '#8e44ad' },
              { step: '03', title: 'Execution', description: 'We deploy our resources, leveraging our global network to deliver results with speed and precision.', color: '#2ecc71' },
              { step: '04', title: 'Support & Growth', description: 'We provide ongoing support and optimization to ensure long-term success and scalability.', color: '#1e3a8a' },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
                data-testid={`process-step-${index}`}
              >
                <div className="bg-slate-50 p-6 rounded-xl h-full hover:shadow-md transition-shadow">
                  <span 
                    className="text-4xl font-bold opacity-20"
                    style={{ color: item.color }}
                  >
                    {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-[#1e3a8a] mt-2 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-slate-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-[#1e3a8a]" data-testid="cta-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
              Let's discuss how Radhya Tech Solutions can help you achieve your goals 
              with our comprehensive workforce and technology solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <Button 
                  className="bg-[#0099ff] hover:bg-[#007acc] text-white rounded-full px-8 py-6 text-base font-medium transition-transform hover:scale-105"
                  data-testid="cta-contact-button"
                >
                  Get in Touch
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/services">
                <Button 
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 py-6 text-base font-medium transition-transform hover:scale-105"
                  data-testid="cta-services-button"
                >
                  View Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
