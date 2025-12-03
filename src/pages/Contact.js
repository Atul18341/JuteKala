import React,{ useState, useMemo } from "react";
import { MapPin, Mail, Phone, } from 'lucide-react';
import { PrimaryButton } from "../components/Layout";
import { translations } from "../config";
export const ContactPage = ({ t }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // null, 'sending', 'success', 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simple validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setTimeout(() => setStatus(null), 3000);
      return;
    }
    
    // Simulate API call success after a delay
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(null), 5000);
    }, 1500);
  };

  const statusMessage = useMemo(() => {
    if (status === 'sending') return t('sending_message');
    if (status === 'success') return t('message_success');
    if (status === 'error') return t('message_error');
    return null;
  }, [status, t]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900">{t('get_in_touch')}</h1>
        <p className="mt-3 text-xl text-gray-600">{t('contact_subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
        
        {/* Contact Form (2/3 width) */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Send us a message</h2>
            
            {/* Form Fields */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">{t('name')}</label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-green-700 focus:border-green-700 transition"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">{t('email')}</label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-green-700 focus:border-green-700 transition"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">{t('message')}</label>
              <textarea
                name="message"
                id="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-green-700 focus:border-green-700 transition"
              ></textarea>
            </div>
            
            {/* Status Message */}
            {statusMessage && (
              <div className={`p-3 rounded-lg text-center font-medium ${
                status === 'success' ? 'bg-green-100 text-green-700' : 
                status === 'error' ? 'bg-red-100 text-red-700' : 
                'bg-blue-100 text-blue-700'
              }`}>
                {statusMessage}
              </div>
            )}

            {/* Submit Button */}
            <PrimaryButton type="submit" disabled={status === 'sending'} className="w-full">
              {status === 'sending' ? t('sending') : t('send_message')}
            </PrimaryButton>
          </form>
        </div>

        {/* Contact Info (1/3 width) */}
        <div className="lg:col-span-1 bg-green-50 p-6 rounded-xl space-y-8">
            <h2 className="text-2xl font-bold text-gray-800 border-b pb-3 mb-5">Contact Details</h2>

            <div className="flex items-start space-x-4">
                <MapPin size={24} className="text-green-700 flex-shrink-0 mt-1" />
                <div>
                    <h3 className="font-semibold text-lg text-gray-900">{t('contact_location')}</h3>
                    <p className="text-gray-600">Above Hari Babu Jewellers, Madhubani-Rahika Road, Madhubani, Bihar 847238, India</p>
                </div>
            </div>

            <div className="flex items-start space-x-4">
                <Mail size={24} className="text-green-700 flex-shrink-0 mt-1" />
                <div>
                    <h3 className="font-semibold text-lg text-gray-900">{t('contact_email')}</h3>
                    <p className="text-gray-600">jutekalaindia@gmail.com</p>
                </div>
            </div>

            <div className="flex items-start space-x-4">
                <Phone size={24} className="text-green-700 flex-shrink-0 mt-1" />
                <div>
                    <h3 className="font-semibold text-lg text-gray-900">{t('contact_phone')}</h3>
                    <p className="text-gray-600">+91 95465 62284</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};