'use client';

import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import { Heart, Hand, Sparkles, Star, Users, Award, CheckCircle, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const services = [
    {
      icon: Heart,
      title: 'Bridal Mehandi',
      description: 'Exquisite bridal designs that make your special day unforgettable with intricate patterns and traditional motifs.',
      features: ['Full hand & feet designs', 'Custom bridal patterns', 'Natural dark color', 'Personalized elements']
    },
    {
      icon: Hand,
      title: 'Arabic Mehandi',
      description: 'Modern Arabic designs featuring bold patterns, flowing lines, and contemporary aesthetic appeal.',
      features: ['Bold floral patterns', 'Modern designs', 'Quick application', 'Elegant finish']
    },
    {
      icon: Sparkles,
      title: 'Rajasthani Mehandi',
      description: 'Traditional Rajasthani style with dense patterns, peacock motifs, and royal heritage designs.',
      features: ['Dense coverage', 'Traditional motifs', 'Peacock designs', 'Royal patterns']
    },
    {
      icon: Star,
      title: 'Hand Mehandi',
      description: 'Beautiful hand designs perfect for any occasion, from festivals to casual events.',
      features: ['Variety of styles', 'Quick designs', 'Festival specials', 'Custom requests']
    },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      text: 'The bridal mehandi was absolutely stunning! The intricate designs and the dark color lasted for weeks. Highly recommended!',
      rating: 5
    },
    {
      name: 'Anjali Verma',
      text: 'Professional service and beautiful designs. The team was punctual and very skilled. Perfect for my wedding day!',
      rating: 5
    },
    {
      name: 'Kavita Singh',
      text: 'Amazing experience! The Arabic mehandi design was exactly what I wanted. Will definitely book again for future events.',
      rating: 5
    },
  ];

  const features = [
    {
      icon: Award,
      title: '15+ Years Experience',
      description: 'Trusted by thousands of brides and families'
    },
    {
      icon: CheckCircle,
      title: '100% Natural Henna',
      description: 'Chemical-free and skin-safe products'
    },
    {
      icon: Clock,
      title: 'On-Time Service',
      description: 'Punctual and professional appointments'
    },
    {
      icon: Users,
      title: 'Group Bookings',
      description: 'Special packages for families and events'
    },
  ];

  return (
    <>
      <Hero />

      <section className="py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Us?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              We combine traditional artistry with modern designs to create unforgettable mehandi experiences
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-gray-50 dark:bg-gray-800 hover:shadow-lg transition-shadow duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 mb-4">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Services
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              From traditional bridal designs to modern Arabic patterns, we offer a wide range of mehandi services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-3 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-medium transition-colors duration-200 shadow-lg"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Our Clients Say
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our happy clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {testimonial.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-rose-600 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Book Your Appointment?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Contact us today to discuss your mehandi needs and let us create beautiful designs for your special occasion
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-white text-rose-600 hover:bg-gray-100 font-medium transition-colors duration-200 shadow-lg"
            >
              Book Now
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg border-2 border-white text-white hover:bg-white/10 font-medium transition-colors duration-200"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
