import { ArrowLeft, MessageCircle, Phone, Mail, Clock, HelpCircle } from 'lucide-react';
import { useState } from 'react';

interface CustomerSupportScreenProps {
  onBack: () => void;
}

export default function CustomerSupportScreen({ onBack }: CustomerSupportScreenProps) {
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState('');

  const handleSubmit = () => {
    if (!subject || !message) {
      alert('Please fill in all fields');
      return;
    }
    alert('Message sent! Our support team will get back to you within 24 hours.');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200 bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="size-6" />
        </button>
        <h1 className="text-xl font-bold flex-1">Customer Support</h1>
      </div>

      <div className="px-6 py-6">
        {/* Contact Methods */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-4">Get in Touch</h2>
          <div className="space-y-3">
            <a 
              href="tel:+1234567890"
              className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl hover:from-orange-600 hover:to-red-700 transition-colors"
            >
              <div className="p-3 bg-white bg-opacity-20 rounded-full">
                <Phone className="size-6" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-semibold">Call Us</div>
                <div className="text-sm opacity-90">+1 (234) 567-890</div>
              </div>
            </a>

            <a 
              href="mailto:support@zippyeats.com"
              className="w-full flex items-center gap-4 p-4 border-2 border-orange-500 text-orange-600 rounded-xl hover:bg-orange-50 transition-colors"
            >
              <div className="p-3 bg-orange-100 rounded-full">
                <Mail className="size-6" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-semibold">Email Us</div>
                <div className="text-sm text-gray-600">support@zippyeats.com</div>
              </div>
            </a>

            <button className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-orange-300 transition-colors">
              <div className="p-3 bg-gray-100 rounded-full">
                <MessageCircle className="size-6 text-gray-600" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-semibold">Live Chat</div>
                <div className="text-sm text-gray-600">Available 24/7</div>
              </div>
            </button>
          </div>
        </div>

        {/* Operating Hours */}
        <div className="mb-8 p-4 bg-orange-50 border border-orange-200 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="size-5 text-orange-600" />
            <h3 className="font-bold text-orange-900">Support Hours</h3>
          </div>
          <p className="text-sm text-orange-800">Monday - Friday: 8:00 AM - 10:00 PM</p>
          <p className="text-sm text-orange-800">Saturday - Sunday: 9:00 AM - 9:00 PM</p>
        </div>

        {/* Contact Form */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-4">Send us a Message</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject
              </label>
              <input
                type="text"
                placeholder="What can we help you with?"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                placeholder="Describe your issue or question..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors resize-none"
              />
            </div>
            <button
              onClick={handleSubmit}
              className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-red-700 transition-colors shadow-lg"
            >
              Send Message
            </button>
          </div>
        </div>

        {/* FAQ Link */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <HelpCircle className="size-5 text-blue-600" />
            <h3 className="font-bold text-blue-900">Looking for quick answers?</h3>
          </div>
          <p className="text-sm text-blue-800 mb-3">
            Check out our FAQ section for instant solutions to common questions.
          </p>
          <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
            Browse FAQ →
          </button>
        </div>
      </div>
    </div>
  );
}
