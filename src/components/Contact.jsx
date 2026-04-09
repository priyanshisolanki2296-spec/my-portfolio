import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, Github, Linkedin, Twitter } from 'lucide-react';

const Contact = ({ email }) => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      
      let data;
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.indexOf("application/json") !== -1) {
        data = await res.json();
      } else {
        const text = await res.text();
        console.error('Non-JSON response received:', text);
        throw new Error('Server returned non-JSON response');
      }
      
      if (res.ok) {
        setStatus({ type: 'success', message: 'Thank you! Your message has been sent.' });
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus({ type: 'error', message: data.error || 'Something went wrong. Please try again.' });
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setStatus({ type: 'error', message: 'Failed to connect to the server.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">Get In Touch</h2>
            <p className="text-xl text-[#525252] leading-relaxed">
              Have a project in mind? Let's build something great together. 
              I'm always open to discussing new ideas or creative collaborations.
            </p>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-widest text-[#a3a3a3] font-bold">Email Me At</p>
              <a href={`mailto:${email}`} className="text-2xl font-medium hover:text-[#737373] transition-colors">
                {email || 'your@email.com'}
              </a>
            </div>
            
            <div className="flex gap-6 pt-4">
              <a href="#" className="p-3 bg-[#f5f5f5] rounded-2xl text-[#737373] hover:text-[#1a1a1a] transition-all">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="p-3 bg-[#f5f5f5] rounded-2xl text-[#737373] hover:text-[#1a1a1a] transition-all">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="#" className="p-3 bg-[#f5f5f5] rounded-2xl text-[#737373] hover:text-[#1a1a1a] transition-all">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white border border-[#e5e5e5] rounded-[2.5rem] p-8 md:p-12 shadow-sm"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#a3a3a3]">Name</label>
                <input 
                  type="text" 
                  required
                  value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                  placeholder="Your name"
                  className="w-full px-6 py-4 bg-[#fafaf9] border border-[#e5e5e5] rounded-2xl focus:outline-none focus:border-[#1a1a1a] transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#a3a3a3]">Email</label>
                <input 
                  type="email" 
                  required
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                  placeholder="your@email.com"
                  className="w-full px-6 py-4 bg-[#fafaf9] border border-[#e5e5e5] rounded-2xl focus:outline-none focus:border-[#1a1a1a] transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#a3a3a3]">Message</label>
                <textarea 
                  required
                  rows={4}
                  value={form.message}
                  onChange={e => setForm({...form, message: e.target.value})}
                  placeholder="How can I help you?"
                  className="w-full px-6 py-4 bg-[#fafaf9] border border-[#e5e5e5] rounded-2xl focus:outline-none focus:border-[#1a1a1a] transition-colors resize-none"
                />
              </div>
            </div>
            
            <div className="flex flex-col gap-4">
              <button 
                type="submit"
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-[#1a1a1a] text-white rounded-2xl hover:bg-black transition-all font-medium disabled:opacity-50 shadow-lg shadow-black/5"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="w-4 h-4" />
              </button>
              
              {status.message && (
                <div className={`flex items-center gap-2 text-sm font-medium justify-center ${status.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                  {status.type === 'success' && <CheckCircle2 className="w-4 h-4" />}
                  {status.message}
                </div>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
