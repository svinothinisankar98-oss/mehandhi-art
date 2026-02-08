"use client";
import Image from "next/image";

import Link from "next/link";
import { ArrowRight, Award, Users, Calendar } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-gradient-to-br from-rose-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 text-sm font-medium">
                <Award className="h-4 w-4 mr-2" />
                Award-Winning Mehandi Artist
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
              Beautiful Mehandi Designs for Your
              <span className="text-rose-600 dark:text-rose-400">
                {" "}
                Special Day
              </span>
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Professional mehandi artist with 15+ years of experience in
              bridal, Arabic, and traditional designs. Transform your hands into
              stunning works of art with our intricate patterns and natural
              henna.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-medium transition-colors duration-200 shadow-lg hover:shadow-xl"
              >
                Book Appointment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg border-2 border-rose-600 text-rose-600 dark:text-rose-400 dark:border-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 font-medium transition-colors duration-200"
              >
                View Gallery
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200 dark:border-gray-700">
              <div>
                <div className="flex items-center space-x-2 text-rose-600 dark:text-rose-400 mb-1">
                  <Award className="h-5 w-5" />
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    15+
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Years Experience
                </p>
              </div>
              <div>
                <div className="flex items-center space-x-2 text-rose-600 dark:text-rose-400 mb-1">
                  <Users className="h-5 w-5" />
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    5000+
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Happy Clients
                </p>
              </div>
              <div>
                <div className="flex items-center space-x-2 text-rose-600 dark:text-rose-400 mb-1">
                  <Calendar className="h-5 w-5" />
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    24/7
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Support
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {/* Aspect ratio container */}
              <div className="relative aspect-[3/4]">
                <Image
                  src="/images/image10.png"
                  alt="Exquisite bridal mehndi artistry on front and back hands"
                  fill
                  priority
                  className="object-cover"
                />

                {/* Optional overlay for text readability */}
                <div className="absolute inset-0 bg-black/20 flex items-end">
                  <p className="p-6 text-white font-semibold text-lg">
                    Exquisite Mehndi Artistry
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative blobs */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-rose-500/20 dark:bg-rose-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-orange-500/20 dark:bg-orange-500/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
