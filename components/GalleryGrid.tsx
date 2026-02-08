"use client";
import Image from "next/image";

import { useState } from "react";
import { X } from "lucide-react";

interface GalleryItem {
  id: number;
  category: string;
  alt: string;
  src: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    category: "Hand",
    src: "/images/image1.jpg",
    alt: "Bridal Mehandi Design 1",
  },
  {
    id: 2,
    category: "Hand",
    src: "/images/image2.jpg",
    alt: "Arabic Mehandi Design 1",
  },
  {
    id: 3,
    category: "Hand",
    src: "/images/image3.jpg",
    alt: "Bridal Mehandi Design 2",
  },
  {
    id: 4,
    category: "Hand",
    src: "/images/image4.jpg",
    alt: "Hand Mehandi Design 1",
  },
  {
    id: 5,
    category: "Hand",
    src: "/images/image5.jpg",
    alt: "Foot Mehandi Design 1",
  },
  {
    id: 6,
    category: "Hand",
    src: "/images/image6.jpg",
    alt: "Arabic Mehandi Design 2",
  },
  {
    id: 7,
    category: "Hand",
    src: "/images/image7.jpg",
    alt: "Bridal Mehandi Design 3",
  },
  {
    id: 8,
    category: "Hand",
    src: "/images/image8.jpg",
    alt: "Hand Mehandi Design 2",
  },
  {
    id: 9,
    category: "Hand",
    src: "/images/image9.jpg",
    alt: "Rajasthani Mehandi Design 1",
  },
  {
    id: 10,
    category: "Hand",
    src: "/images/image10.png",
    alt: "Foot Mehandi Design 2",
  },
  {
    id: 11,
    category: "Hand",
    src: "/images/image10.png",
    alt: "Arabic Mehandi Design 3",
  },
  {
    id: 12,
    category: "Hand",
    src: "/images/image10.png",
    alt: "Bridal Mehandi Design 4",
  },
];

export default function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const categories = ["All", "Bridal", "Arabic", "Hand", "Foot", "Rajasthani"];

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <>
      <div className="mb-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? "bg-rose-600 text-white shadow-lg"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedImage(item.id)}
            className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            {/* IMAGE */}
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw,
               (max-width: 1024px) 50vw,
               (max-width: 1280px) 33vw,
               25vw"
            />

            {/* HOVER OVERLAY */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
              <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium">
                View Details
              </span>
            </div>

            {/* CATEGORY BADGE */}
            <div className="absolute top-3 left-3 z-10">
              <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-gray-900/90 text-xs font-medium text-gray-800 dark:text-gray-200">
                {item.category}
              </span>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="h-6 w-6 text-white" />
          </button>
          <div className="max-w-4xl w-full aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-rose-300 to-orange-300 flex items-center justify-center">
            <div className="text-center text-white">
              <p className="text-6xl mb-4">🎨</p>
              <p className="text-lg">
                {galleryItems.find((item) => item.id === selectedImage)?.alt}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
