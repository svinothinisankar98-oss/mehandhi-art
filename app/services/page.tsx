'use client';

import ServiceCard from '@/components/ServiceCard';
import { Heart, Hand, Footprints, Sparkles, Crown, Palette, Star, Flower2 } from 'lucide-react';
import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      icon: Heart,
      title: 'Bridal Mehandi',
      description: 'Exquisite bridal designs that make your wedding day unforgettable. Our intricate patterns include traditional motifs, personalized elements, and stunning detail work.',
      features: [
        'Full hand and feet coverage',
        'Custom bridal patterns with bride & groom names',
        'Traditional and contemporary fusion designs',
        'Natural dark color guarantee',
        'Personalized design consultation',
        'Premium quality natural henna'
      ]
    },
    {
      icon: Hand,
      title: 'Arabic Mehandi',
      description: 'Bold and beautiful Arabic designs featuring flowing patterns, large floral motifs, and modern aesthetic appeal perfect for any occasion.',
      features: [
        'Bold floral and vine patterns',
        'Modern and contemporary designs',
        'Quick application process',
        'Elegant and sophisticated look',
        'Suitable for all occasions',
        'Beautiful finishing'
      ]
    },
    {
      icon: Crown,
      title: 'Rajasthani Mehandi',
      description: 'Traditional Rajasthani style featuring dense patterns, peacock motifs, and intricate royal heritage designs that showcase cultural richness.',
      features: [
        'Dense and intricate coverage',
        'Traditional Rajasthani motifs',
        'Peacock and palanquin designs',
        'Royal and regal patterns',
        'Full palm coverage',
        'Cultural heritage designs'
      ]
    },
    {
      icon: Footprints,
      title: 'Foot Mehandi',
      description: 'Beautiful foot designs that complement your hand mehandi perfectly. From simple to elaborate patterns for any style preference.',
      features: [
        'Full feet coverage options',
        'Ankle and toe designs',
        'Matching hand patterns',
        'Bridal foot specialties',
        'Contemporary styles',
        'Traditional patterns'
      ]
    },
    {
      icon: Sparkles,
      title: 'Glitter Mehandi',
      description: 'Add sparkle to your designs with our glitter mehandi service. Perfect for parties and special events with a touch of glamour.',
      features: [
        'Colorful glitter options',
        'Party and festival special',
        'Quick application',
        'Temporary and fun',
        'Safe skin-friendly glitter',
        'Trendy designs'
      ]
    },
    {
      icon: Palette,
      title: 'Heavy Mehandi',
      description: 'Intricate and detailed heavy mehandi designs perfect for brides who want complete coverage with elaborate patterns.',
      features: [
        'Complete coverage design',
        'Highly detailed patterns',
        'Extended application time',
        'Premium bridal choice',
        'Complex motifs',
        'Showcase designs'
      ]
    },
    {
      icon: Star,
      title: 'Festival Mehandi',
      description: 'Quick and beautiful designs perfect for festivals like Karwa Chauth, Diwali, Teej, and other celebrations.',
      features: [
        'Quick application designs',
        'Festival special patterns',
        'Traditional motifs',
        'Affordable pricing',
        'Group booking available',
        'Multiple style options'
      ]
    },
    {
      icon: Flower2,
      title: 'Contemporary Mehandi',
      description: 'Modern fusion designs combining traditional elements with contemporary patterns for a unique and trendy look.',
      features: [
        'Modern design elements',
        'Fusion of styles',
        'Unique patterns',
        'Trendy and fashionable',
        'Minimalist options',
        'Creative designs'
      ]
    },
  ];

  const packages = [
    {
      name: 'Bridal Package',
      price: 'Custom Quote',
      features: [
        'Full bridal mehandi (hands & feet)',
        'Design consultation',
        'Premium quality henna',
        'Aftercare kit included',
        'On-location service',
        'Multiple artists for faster service'
      ]
    },
    {
      name: 'Family Package',
      price: 'Starting ₹5000',
      features: [
        'Mehandi for 5-10 family members',
        'Mix of simple & medium designs',
        'Group discount applied',
        'On-location service',
        'Flexible timing',
        'Multiple style options'
      ]
    },
    {
      name: 'Party Package',
      price: 'Starting ₹3000',
      features: [
        'Quick designs for parties',
        'Festival special patterns',
        'Group bookings welcome',
        'Affordable rates',
        'On-time service',
        'Variety of designs'
      ]
    },
  ];

  return (
    <div className="pt-16">
      <section className="py-16 md:py-24 bg-gradient-to-br from-rose-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Our Mehandi Services
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              From traditional bridal designs to modern contemporary patterns, we offer a comprehensive range of mehandi services for every occasion
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Packages
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Choose from our specially curated packages designed for different occasions and group sizes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-rose-500">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {pkg.name}
                </h3>
                <div className="text-3xl font-bold text-rose-600 dark:text-rose-400 mb-6">
                  {pkg.price}
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="block text-center px-6 py-3 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-medium transition-colors duration-200"
                >
                  Book Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Booking Process
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Contact Us', description: 'Reach out via phone, WhatsApp, or contact form' },
              { step: '02', title: 'Discuss Details', description: 'Share your event date, design preferences, and requirements' },
              { step: '03', title: 'Confirm Booking', description: 'We confirm availability and finalize the booking' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 text-2xl font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-rose-600 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Book Your Service?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Contact us today to discuss your requirements and get a personalized quote
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-white text-rose-600 hover:bg-gray-100 font-medium transition-colors duration-200 shadow-lg"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
