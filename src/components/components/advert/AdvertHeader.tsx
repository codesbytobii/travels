import React, { useState, useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";

interface AdvertHeaderProps {
  cards: {
    id: number;
    category_id: number;
    image: string[]; // Array of image URLs
    header: string;
    location: string;
    amount: string;
    content: string;
    excerpt: string;
  }[];
}

const AdvertHeader: React.FC<AdvertHeaderProps> = ({ cards }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const totalSlides = cards.length;
  const totalImages = cards[currentIndex]?.image.length || 0;

  useEffect(() => {
    const interval = setInterval(() => {
      if (imageIndex < totalImages - 1) {
        setImageIndex((prev) => prev + 1);
      } else {
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
        setImageIndex(0);
      }
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, [imageIndex, totalImages, totalSlides]);

  const handleSlide = (direction: "next" | "prev") => {
    if (direction === "next") {
      if (imageIndex < totalImages - 1) {
        setImageIndex((prev) => prev + 1);
      } else {
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
        setImageIndex(0);
      }
    } else {
      if (imageIndex > 0) {
        setImageIndex((prev) => prev - 1);
      } else {
        setCurrentIndex((prev) => (prev - 1 < 0 ? totalSlides - 1 : prev - 1));
        setImageIndex(
          cards[currentIndex - 1 < 0 ? totalSlides - 1 : currentIndex - 1].image
            .length - 1
        );
      }
    }
  };

  return (
    <header className="relative w-full">
      <div className="relative inset-0 flex transition-transform duration-500 ease-in-out">
        {cards.map((card) => (
          <div key={card.id} className="min-w-full relative">
            <img
              src={`https://travels.ffsdgroup.com/storage/${card.image[imageIndex]}`}
              alt={card.header}
              className="w-full object-contain"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 px-4 sm:px-6 md:px-12 text-center">
              <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-bold max-w-md sm:max-w-3xl">
                {card.header}
              </h1>
              <h2 className="text-white mt-2 sm:mt-4 text-sm sm:text-lg leading-tight max-w-sm sm:max-w-2xl bg-[#E5302f] bg-opacity-100 p-2 rounded-lg">
                {card.excerpt}
              </h2>
            </div>
          </div>
        ))}
      </div>
      {/* Navigation buttons */}
      <button
        onClick={() => handleSlide("prev")}
        className="absolute top-1/2 left-4 p-2 rounded-full bg-white shadow-lg -translate-y-1/2"
      >
        <ChevronLeftIcon className="h-6 w-6 text-gray-700" />
      </button>
      <button
        onClick={() => handleSlide("next")}
        className="absolute top-1/2 right-4 p-2 rounded-full bg-white shadow-lg -translate-y-1/2"
      >
        <ChevronRightIcon className="h-6 w-6 text-gray-700" />
      </button>
    </header>
  );
};

export default AdvertHeader;
