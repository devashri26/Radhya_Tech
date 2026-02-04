import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  Globe, 
  Clock, 
  GraduationCap, 
  Code, 
  BookOpen, 
  Send,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const CareersPage = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    area_of_expertise: '',
    why_join: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.full_name || !formData.email || !formData.area_of_expertise || !formData.why_join) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.post(`${API}/applications`, formData);
      setIsSubmitted(true);
      toast.success('Application submitted successfully!');
      setFormData({
        full_name: '',
        email: '',
        area_of_expertise: '',
        why_join: '',
      });
    } catch (error) {
      console.error('Error submitting application:', error);
      toast.error('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20" data-testid="careers-page">
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-gradient-hero" data-testid="careers-hero">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-[#0099ff] font-semibold text-sm uppercase tracking-wider">Careers</span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#1e3a8a] mt-4 mb-6">
              Unlock Your Potential with Radhya Tech Solutions
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              "Empowering businesses with the right talent, and empowering talent with the right opportunities."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 lg:py-28 bg-white" data-testid="careers-benefits">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-4">Why Work With Us?</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              We invest in people. Fostering talent, nurturing growth, and shaping fulfilling careers is our priority.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-center"
              data-testid="benefit-card-0"
            >
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto bg-[#0099ff]/15">
                <GraduationCap className="w-8 h-8 text-[#0099ff]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a8a] mb-3">Continuous Learning</h3>
              <p className="text-slate-600 leading-relaxed">Access to the latest certifications and training.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-center"
              data-testid="benefit-card-1"
            >
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto bg-[#8e44ad]/15">
                <Globe className="w-8 h-8 text-[#8e44ad]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a8a] mb-3">Global Exposure</h3>
              <p className="text-slate-600 leading-relaxed">Opportunities to work on international projects across Sweden, India, and Globally.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-center"
              data-testid="benefit-card-2"
            >
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto bg-[#2ecc71]/15">
                <Clock className="w-8 h-8 text-[#2ecc71]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a8a] mb-3">Work-Life Balance</h3>
              <p className="text-slate-600 leading-relaxed">Flexible working models including hybrid and remote options.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="py-20 lg:py-28 bg-[#f8fafc]" data-testid="careers-openings">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-4">Current Openings</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Join our team and be part of something extraordinary.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm"
              data-testid="opening-card-0"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#0099ff]/15">
                  <Code className="w-6 h-6 text-[#0099ff]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1e3a8a]">Software and Web Development</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">Java Developer</span>
                </li>
                <li className="flex items-center gap-3">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">Python Developer</span>
                </li>
                <li className="flex items-center gap-3">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">Full Stack Developer</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm"
              data-testid="opening-card-1"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#8e44ad]/15">
                  <BookOpen className="w-6 h-6 text-[#8e44ad]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1e3a8a]">Academic Trainers</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">Web Development Trainer</span>
                </li>
                <li className="flex items-center gap-3">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">AI/ML Trainer</span>
                </li>
                <li className="flex items-center gap-3">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">Data Science Trainer</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 lg:py-28 bg-white" data-testid="careers-form">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-4">Apply Now</h2>
              <p className="text-slate-600 text-lg">
                Don't see a role that fits? We are always looking for exceptional talent. 
                Send us your CV, and let's build the future together.
              </p>
            </div>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#2ecc71]/10 border border-[#2ecc71]/20 rounded-xl p-8 text-center"
                data-testid="application-success"
              >
                <div className="w-16 h-16 bg-[#2ecc71]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-[#2ecc71]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1e3a8a] mb-2">Application Submitted!</h3>
                <p className="text-slate-600 mb-4">
                  Thank you for your interest. We'll review your application and get back to you soon.
                </p>
                <Button 
                  onClick={() => setIsSubmitted(false)}
                  variant="outline"
                  className="border-[#0099ff] text-[#0099ff] hover:bg-[#0099ff]/10"
                  data-testid="submit-another-btn"
                >
                  Submit Another Application
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" data-testid="application-form">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="full_name">Full Name *</Label>
                    <Input
                      id="full_name"
                      placeholder="Your full name"
                      value={formData.full_name}
                      onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                      className="focus:ring-[#0099ff] focus:border-[#0099ff]"
                      data-testid="input-full-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="focus:ring-[#0099ff] focus:border-[#0099ff]"
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="area_of_expertise">Area of Expertise / Desired Role *</Label>
                  <Select 
                    value={formData.area_of_expertise} 
                    onValueChange={(value) => setFormData({ ...formData, area_of_expertise: value })}
                  >
                    <SelectTrigger data-testid="select-expertise">
                      <SelectValue placeholder="Select your area of expertise" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="java-developer">Java Developer</SelectItem>
                      <SelectItem value="python-developer">Python Developer</SelectItem>
                      <SelectItem value="fullstack-developer">Full Stack Developer</SelectItem>
                      <SelectItem value="web-trainer">Web Development Trainer</SelectItem>
                      <SelectItem value="ai-ml-trainer">AI/ML Trainer</SelectItem>
                      <SelectItem value="data-science-trainer">Data Science Trainer</SelectItem>
                      <SelectItem value="hr-manager">HR Manager</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="why_join">Why do you want to join us? *</Label>
                  <Textarea
                    id="why_join"
                    placeholder="Tell us about yourself and why you'd like to join Radhya Tech Solutions..."
                    rows={5}
                    value={formData.why_join}
                    onChange={(e) => setFormData({ ...formData, why_join: e.target.value })}
                    className="focus:ring-[#0099ff] focus:border-[#0099ff]"
                    data-testid="textarea-why-join"
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-[#0099ff] hover:bg-[#007acc] text-white rounded-full py-6 text-base font-medium transition-transform hover:scale-[1.02]"
                  data-testid="submit-application-btn"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 w-5 h-5" />
                      Submit Application
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CareersPage;
