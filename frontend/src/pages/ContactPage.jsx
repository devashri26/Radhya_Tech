import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Send, 
  CheckCircle,
  Loader2,
  Building2,
  Clock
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

const offices = [
  {
    name: 'Sweden Office',
    address: 'Helsingborg, Sweden',
    phone: '+46 XXX XXX XXX',
    email: 'sweden@radhyatech.com',
    color: '#0099ff',
  },
  {
    name: 'India Office',
    address: 'Tech Hub, India',
    phone: '+91 XXX XXX XXXX',
    email: 'india@radhyatech.com',
    color: '#2ecc71',
  },
];

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    inquiry_type: '',
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.inquiry_type || !formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.post(`${API}/inquiries`, formData);
      setIsSubmitted(true);
      toast.success('Inquiry submitted successfully!');
      setFormData({
        inquiry_type: '',
        name: '',
        email: '',
        message: '',
      });
    } catch (error) {
      console.error('Error submitting inquiry:', error);
      toast.error('Failed to submit inquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20" data-testid="contact-page">
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-gradient-hero" data-testid="contact-hero">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-[#0099ff] font-semibold text-sm uppercase tracking-wider">Contact Us</span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#1e3a8a] mt-4 mb-6">
              Let's Connect Globally
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Whether you are a startup looking for talent or a university seeking collaboration, 
              we are eager to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 lg:py-28 bg-white" data-testid="contact-main">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-[#1e3a8a] mb-8">
                Get in Touch
              </h2>
              
              <div className="space-y-8">
                {offices.map((office, index) => (
                  <div 
                    key={office.name}
                    className="bg-[#f8fafc] p-6 rounded-xl border border-slate-100"
                    data-testid={`office-card-${index}`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${office.color}15` }}
                      >
                        <Building2 className="w-5 h-5" style={{ color: office.color }} />
                      </div>
                      <h3 className="text-lg font-semibold text-[#1e3a8a]">
                        {office.name}
                      </h3>
                    </div>
                    <div className="space-y-3 ml-13">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-600">{office.address}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-slate-400 flex-shrink-0" />
                        <span className="text-slate-600">{office.phone}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-slate-400 flex-shrink-0" />
                        <a 
                          href={`mailto:${office.email}`}
                          className="text-[#0099ff] hover:underline"
                        >
                          {office.email}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Business Hours */}
              <div className="mt-8 p-6 bg-[#1e3a8a]/5 rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-[#1e3a8a]" />
                  <h3 className="text-lg font-semibold text-[#1e3a8a]">Business Hours</h3>
                </div>
                <p className="text-slate-600">
                  Monday - Friday: 9:00 AM - 6:00 PM (CET/IST)<br />
                  Weekend: Closed
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2 className="text-3xl font-bold text-[#1e3a8a] mb-8">
                Send an Inquiry
              </h2>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#2ecc71]/10 border border-[#2ecc71]/20 rounded-xl p-8 text-center"
                  data-testid="inquiry-success"
                >
                  <div className="w-16 h-16 bg-[#2ecc71]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-[#2ecc71]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#1e3a8a] mb-2">
                    Inquiry Submitted!
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Thank you for reaching out. We'll get back to you within 24-48 hours.
                  </p>
                  <Button 
                    onClick={() => setIsSubmitted(false)}
                    variant="outline"
                    className="border-[#0099ff] text-[#0099ff] hover:bg-[#0099ff]/10"
                    data-testid="send-another-btn"
                  >
                    Send Another Inquiry
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                  <div className="space-y-2">
                    <Label htmlFor="inquiry_type">I am a *</Label>
                    <Select 
                      value={formData.inquiry_type} 
                      onValueChange={(value) => setFormData({ ...formData, inquiry_type: value })}
                    >
                      <SelectTrigger data-testid="select-inquiry-type">
                        <SelectValue placeholder="Select inquiry type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Client">Client</SelectItem>
                        <SelectItem value="Candidate">Candidate</SelectItem>
                        <SelectItem value="Partner">Partner</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="focus:ring-[#0099ff] focus:border-[#0099ff]"
                        data-testid="input-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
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
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your needs..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="focus:ring-[#0099ff] focus:border-[#0099ff]"
                      data-testid="textarea-message"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-[#0099ff] hover:bg-[#007acc] text-white rounded-full py-6 text-base font-medium transition-transform hover:scale-[1.02]"
                    data-testid="submit-inquiry-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 w-5 h-5" />
                        Submit Inquiry
                      </>
                    )}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Optional placeholder) */}
      <section className="py-20 lg:py-28 bg-[#f8fafc]" data-testid="contact-map">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-[#1e3a8a] mb-4">
              Our Global Presence
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-8">
              Strategically located in Sweden and India to serve clients across Europe and Asia.
            </p>
            <div className="bg-gradient-to-br from-[#0099ff]/10 to-[#8e44ad]/10 rounded-2xl h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="flex justify-center gap-8">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-[#0099ff]"></div>
                    <span className="text-slate-600 font-medium">Sweden</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-[#2ecc71]"></div>
                    <span className="text-slate-600 font-medium">India</span>
                  </div>
                </div>
                <p className="text-slate-500 mt-4 text-sm">Interactive map coming soon</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
