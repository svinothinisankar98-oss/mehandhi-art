'use client';

import ContactForm from '@/components/ContactForm';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91-9999999999', '+91-8888888888'],
      action: 'Call us anytime'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@anujmehandiart.com', 'bookings@anujmehandiart.com'],
      action: 'Send us an email'
    },
    {
      icon: MapPin,
      title: 'Location',
      details: ['New Delhi, India'],
      action: 'On-location services available'
    },
    {
      icon: Clock,
      title: 'Working Hours',
      details: ['Mon - Sun: 9:00 AM - 9:00 PM', '24/7 Emergency Support'],
      action: 'Book appointments in advance'
    },
  ];

  const faqs = [
    {
      question: 'How far in advance should I book?',
      answer: 'For weddings and large events, we recommend booking 2-4 weeks in advance, especially during peak wedding season. For regular services, 3-5 days notice is usually sufficient.'
    },
    {
      question: 'Do you provide on-location services?',
      answer: 'Yes, we provide on-location services for weddings, parties, and events across Delhi and nearby areas. Travel charges may apply depending on the location.'
    },
    {
      question: 'What type of henna do you use?',
      answer: 'We use 100% natural, chemical-free henna that is safe for all skin types. Our henna provides a beautiful, dark color that lasts 1-2 weeks.'
    },
    {
      question: 'How long does the mehandi application take?',
      answer: 'Application time varies based on the design complexity. Simple designs take 15-30 minutes, medium designs 30-60 minutes, and full bridal mehandi can take 2-4 hours.'
    },
  ];

  return (
    <div className="pt-16">
      <section className="py-16 md:py-24 bg-gradient-to-br from-rose-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Have questions or ready to book? We're here to help you plan your perfect mehandi experience
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 mb-4">
                  <info.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {info.title}
                </h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-gray-600 dark:text-gray-400 text-sm mb-1">
                    {detail}
                  </p>
                ))}
                <p className="text-rose-600 dark:text-rose-400 text-sm mt-2">
                  {info.action}
                </p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Send Us a Message
              </h2>
              <ContactForm />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Quick Contact
              </h2>

              <div className="space-y-4 mb-8">
                <a
                  href="tel:+919999999999"
                  className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
                    <Phone className="h-6 w-6 text-rose-600 dark:text-rose-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Call Now</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">+91-9999999999</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <MessageCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">WhatsApp</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">Chat with us</p>
                  </div>
                </a>

                <a
                  href="mailto:info@anujmehandiart.com"
                  className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <Mail className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">info@anujmehandiart.com</p>
                  </div>
                </a>
              </div>

              <div className="bg-gradient-to-br from-rose-50 to-orange-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Business Hours
                </h3>
                <div className="space-y-2 text-gray-700 dark:text-gray-300">
                  <div className="flex justify-between">
                    <span>Monday - Sunday</span>
                    <span className="font-semibold">9:00 AM - 9:00 PM</span>
                  </div>
                  <div className="pt-2 border-t border-gray-200 dark:border-gray-600">
                    <p className="text-sm text-rose-600 dark:text-rose-400 font-medium">
                      24/7 emergency support available for weddings
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
