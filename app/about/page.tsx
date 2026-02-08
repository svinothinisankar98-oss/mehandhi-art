'use client';

import { Award, Heart, Users, Star, CheckCircle, TrendingUp } from 'lucide-react';
import type { Metadata } from 'next';

export default function AboutPage() {
  const achievements = [
    { icon: Award, number: '15+', label: 'Years Experience' },
    { icon: Users, number: '5000+', label: 'Happy Clients' },
    { icon: Star, number: '4.9', label: 'Average Rating' },
    { icon: Heart, number: '1000+', label: 'Bridal Events' },
  ];

  const values = [
    {
      icon: CheckCircle,
      title: 'Quality First',
      description: 'We use only the finest natural henna to ensure beautiful, long-lasting designs with deep, rich color.'
    },
    {
      icon: Heart,
      title: 'Customer Satisfaction',
      description: 'Your happiness is our priority. We work closely with each client to bring their vision to life.'
    },
    {
      icon: TrendingUp,
      title: 'Continuous Innovation',
      description: 'While respecting tradition, we constantly evolve our techniques to offer the latest trends and styles.'
    },
  ];

  return (
    <div className="pt-16">
      <section className="py-16 md:py-24 bg-gradient-to-br from-rose-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              About Kalai Mehandi Art
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Crafting beautiful memories through the ancient art of mehandi for over 15 years
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 mb-3">
                  <achievement.icon className="h-6 w-6" />
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {achievement.number}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {achievement.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                  Kalai Mehandi Art began with a passion for transforming traditional henna artistry into contemporary masterpieces. With over 15 years of dedicated practice and thousands of satisfied clients, we have become one of the most trusted names in the mehandi industry.
                </p>
                <p>
                  Our journey started with a simple belief: every bride deserves to feel special on her wedding day, and every celebration should be marked with beautiful, meaningful art. This philosophy has guided us through countless weddings, festivals, and special occasions.
                </p>
                <p>
                  What sets us apart is our commitment to excellence in every design. We combine traditional techniques passed down through generations with modern trends and styles, ensuring that each client receives a unique, personalized experience.
                </p>
                <p>
                  Our team of skilled artists has trained extensively in various mehandi styles including Bridal, Arabic, Rajasthani, and contemporary fusion designs. We use only the finest quality, 100% natural henna to ensure the safety and satisfaction of our clients.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-rose-200 to-orange-200 dark:from-rose-900 dark:to-orange-900 flex items-center justify-center">
                <div className="text-center p-8">
                  <p className="text-6xl mb-4">🎨</p>
                  <p className="text-gray-700 dark:text-gray-300 font-medium text-lg">
                    Celebrating 15+ Years of Artistry
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Values
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              The principles that guide our work and commitment to excellence
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 mb-4">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Kalai Mehandi Art?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              'Over 15 years of professional experience',
              '100% natural and skin-safe henna',
              'Trained and certified mehandi artists',
              'Customized designs for every client',
              'Punctual and professional service',
              'Competitive and transparent pricing',
              'Wide range of traditional and modern styles',
              'Excellent customer reviews and ratings',
              'On-location services available',
              'Group bookings and packages',
              'Free design consultations',
              '24/7 customer support',
            ].map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-rose-600 dark:text-rose-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-300">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-rose-600 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's Create Something Beautiful Together
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Book your appointment today and experience the artistry that has delighted thousands of clients
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-white text-rose-600 hover:bg-gray-100 font-medium transition-colors duration-200 shadow-lg"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}
