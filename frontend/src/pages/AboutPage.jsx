import React from 'react';
import { motion } from 'framer-motion';
import { Target, Heart, Lightbulb, Award, Users, GraduationCap, Briefcase } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="min-h-screen pt-20" data-testid="about-page">
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-gradient-hero" data-testid="about-hero">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <span className="text-[#0099ff] font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#1e3a8a] mt-4 mb-6">
              Your Trusted Partner in Workforce & Technology Solutions
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Radhya Tech Solutions is a forward-thinking consultancy founded by Dr. Anuradha Pawar. 
              We operate at the intersection of Industry, Academia, and Innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-20 lg:py-28 bg-white" data-testid="who-we-are-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
                  alt="Team collaboration"
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-6">Who We Are</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                Much like our global peers, we believe in "People Empowerment." We don't just fill positions; 
                we build teams that drive long-term growth. We foster an open culture that encourages innovation, 
                ensuring that we deliver state-of-the-art technological solutions to clients both locally in 
                Sweden and India, and globally.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed">
                Our mission is to bridge the gap between talent and opportunity, creating lasting partnerships 
                that drive mutual success. We believe that technology and talent are the true engines of progress.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 lg:py-28 bg-[#f8fafc]" data-testid="core-values-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-[#8e44ad] font-semibold text-sm uppercase tracking-wider">Our Foundation</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mt-4 mb-4">Core Values</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              We believe that culture drives performance. These core principles guide every decision we make.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              data-testid="value-card-0"
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-[#0099ff]/15">
                <Heart className="w-7 h-7 text-[#0099ff]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a8a] mb-3">Customer-Centricity</h3>
              <p className="text-slate-600 leading-relaxed">
                Our customers are at the heart of everything we do. We tailor our solutions to help them achieve specific business objectives.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              data-testid="value-card-1"
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-[#8e44ad]/15">
                <Target className="w-7 h-7 text-[#8e44ad]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a8a] mb-3">Integrity & Transparency</h3>
              <p className="text-slate-600 leading-relaxed">
                We believe in doing business the right way—honestly and ethically. This builds a foundation of mutual respect.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              data-testid="value-card-2"
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-[#2ecc71]/15">
                <Lightbulb className="w-7 h-7 text-[#2ecc71]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a8a] mb-3">Innovation</h3>
              <p className="text-slate-600 leading-relaxed">
                We embrace change. Whether it's automating a business process or designing a new curriculum, we constantly seek new methodologies.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              data-testid="value-card-3"
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-[#1e3a8a]/15">
                <Award className="w-7 h-7 text-[#1e3a8a]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a8a] mb-3">Excellence</h3>
              <p className="text-slate-600 leading-relaxed">
                We pursue excellence in every aspect, from delivering meticulously tested software to providing seamless staffing services.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              data-testid="value-card-4"
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-[#0099ff]/15">
                <Users className="w-7 h-7 text-[#0099ff]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a8a] mb-3">Collaboration</h3>
              <p className="text-slate-600 leading-relaxed">
                Success is a collective effort. We foster synergies between academic institutions and corporate industries to create shared value.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section id="leadership" className="py-20 lg:py-28 bg-white" data-testid="leadership-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-[#2ecc71] font-semibold text-sm uppercase tracking-wider">Leadership</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mt-4 mb-4">Meet Our Founder</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-[#eff6ff] to-white rounded-2xl p-8 md:p-12 border border-slate-100">
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                <div className="relative">
                  <div className="w-40 h-40 rounded-2xl overflow-hidden bg-gradient-to-br from-[#0099ff]/20 to-[#8e44ad]/20 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-xl bg-slate-100 flex items-center justify-center">
                      <span className="text-4xl font-bold text-[#1e3a8a]">AP</span>
                    </div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-[#2ecc71] text-white px-4 py-1 rounded-full text-sm font-medium">
                    Founder
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-bold text-[#1e3a8a] mb-2">Dr. Anuradha Pawar</h3>
                  <p className="text-slate-500 mb-4">Founder & CEO</p>
                  <blockquote className="text-lg text-slate-700 italic mb-6 border-l-4 border-[#0099ff] pl-4">
                    "We believe that technology and talent are the true engines of progress."
                  </blockquote>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 justify-center md:justify-start">
                      <GraduationCap className="w-5 h-5 text-[#8e44ad]" />
                      <span className="text-slate-600">Ph.D. (Electronics & Communication)</span>
                    </div>
                    <div className="flex items-center gap-3 justify-center md:justify-start">
                      <GraduationCap className="w-5 h-5 text-[#0099ff]" />
                      <span className="text-slate-600">ME (VLSI Design)</span>
                    </div>
                    <div className="flex items-center gap-3 justify-center md:justify-start">
                      <Briefcase className="w-5 h-5 text-[#2ecc71]" />
                      <span className="text-slate-600">MBA (HRM)</span>
                    </div>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 bg-[#1e3a8a]/10 px-4 py-2 rounded-full">
                    <Award className="w-5 h-5 text-[#1e3a8a]" />
                    <span className="text-[#1e3a8a] font-semibold">15+ Years of Experience</span>
                  </div>
                </div>
              </div>
              <p className="text-slate-600 mt-8 leading-relaxed">
                With over 15+ years of experience across Engineering, Education, and Management, 
                Dr. Anuradha Pawar leads with a vision to merge academic excellence with industrial practicality. 
                Her diverse background enables her to bridge the gap between theoretical knowledge and 
                practical application, making Radhya Tech Solutions a unique partner for businesses 
                seeking innovative solutions.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
