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

const services = [
  {
    id: 'tech',
    icon: Code,
    color: '#0099ff',
    title: 'Technology Consulting',
    description: 'Leveraging cutting-edge technology to drive business efficiency and growth.',
    features: [
      {
        icon: Cloud,
        title: 'Digital Transformation',
        description: 'Leveraging AI, Cloud, and Automation to drive business efficiency.',
      },
      {
        icon: Cog,
        title: 'Custom Software Solutions',
        description: 'Developing rigorously tested software tailored to your specific industry needs, ensuring optimal performance and scalability.',
      },
      {
        icon: LineChart,
        title: 'Project Management',
        description: 'Rigorous agile methodologies to ensure your technical projects are delivered on time and within budget.',
      },
    ],
  },
  {
    id: 'staffing',
    icon: Users,
    color: '#8e44ad',
    title: 'Corporate Staffing & Recruitment',
    description: 'Connecting top talent with leading organizations across the globe.',
    features: [
      {
        icon: UserCheck,
        title: 'Agile Workforce Solutions',
        description: 'Whether you need on-site talent in Helsingborg, hybrid roles, or remote offshore teams in India, we provide flexible staffing that adapts to your project cycles.',
      },
      {
        icon: Search,
        title: 'Executive Search',
        description: 'Identifying and securing top-tier leadership talent that aligns with your organizational culture.',
      },
      {
        icon: Building2,
        title: 'RPO (Recruitment Process Outsourcing)',
        description: 'Managing your entire recruitment function to lower cost-per-hire while increasing candidate quality.',
      },
    ],
  },
  {
    id: 'education',
    icon: GraduationCap,
    color: '#2ecc71',
    title: 'Education & Skill Development',
    description: 'Empowering individuals and teams with knowledge and skills for the future.',
    features: [
      {
        icon: BookOpen,
        title: 'Corporate Training',
        description: 'Upskilling existing teams in emerging technologies (AI, Data Science, AWS) to close the skill gap.',
      },
      {
        icon: Globe2,
        title: 'Overseas Education Consulting',
        description: 'Guiding students and professionals in navigating global education opportunities, with a focus on European universities.',
      },
    ],
  },
  {
    id: 'academia',
    icon: Building2,
    color: '#1e3a8a',
    title: 'Industry-Academia Collaboration',
    description: 'Bridging the gap between academic research and industrial application.',
    features: [
      {
        icon: Microscope,
        title: 'Innovation Labs',
        description: 'Setting up joint research centers where students work on real-world industry problems.',
      },
      {
        icon: Handshake,
        title: 'Placement and Internship Support',
        description: 'We connect Academic Institutions with Industries for student campus placements and internship support.',
      },
      {
        icon: Users,
        title: 'Faculty Exchange Programs',
        description: 'Facilitating knowledge transfer between international universities and local institutions.',
      },
    ],
  },
];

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

      {/* Services Sections */}
      {services.map((service, serviceIndex) => (
        <section 
          key={service.id}
          id={service.id}
          className={`py-20 lg:py-28 ${serviceIndex % 2 === 0 ? 'bg-white' : 'bg-[#f8fafc]'}`}
          data-testid={`service-section-${service.id}`}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col lg:flex-row gap-12 lg:gap-16"
            >
              {/* Service Header */}
              <div className="lg:w-1/3">
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${service.color}15` }}
                >
                  <service.icon className="w-8 h-8" style={{ color: service.color }} />
                </div>
                <h2 className="text-3xl font-bold text-[#1e3a8a] mb-4">
                  {service.title}
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Service Features */}
              <div className="lg:w-2/3 grid md:grid-cols-2 gap-6">
                {service.features.map((feature, featureIndex) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: featureIndex * 0.1 }}
                    className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                    data-testid={`service-feature-${service.id}-${featureIndex}`}
                  >
                    <div 
                      className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${service.color}10` }}
                    >
                      <feature.icon className="w-6 h-6" style={{ color: service.color }} />
                    </div>
                    <h3 className="text-lg font-semibold text-[#1e3a8a] mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      ))}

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
