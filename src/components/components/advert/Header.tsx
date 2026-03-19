import React, { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";

// interface categoriesData {
//     id: number;
//     title: string;
//     icon?: any;
// }

interface HeaderProps {
  categories: {
    id: number;
    title: string;
    content: string;
    icon?: any;
  }[];
}

const Header: React.FC<HeaderProps> = ({ categories }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = categories.length;

  const handleSlide = (direction: "next" | "prev") => {
    setCurrentIndex((prevIndex) =>
      direction === "next"
        ? (prevIndex + 1) % totalSlides
        : (prevIndex - 1 + totalSlides) % totalSlides
    );
  };

  return (
    <header className="relative w-full h-64 md:h-[80vh] overflow-hidden">
      <div
        className="absolute inset-0 flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {categories.map((card, index) => (
          <div key={index} className="min-w-full relative">
            <img
              src={`https://travels.ffsdgroup.com/storage/${card.icon[0]}`}
              alt={card.title}
              className="w-full object-contain"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 px-4 sm:px-6 md:px-12 text-center">
              <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-bold max-w-md sm:max-w-3xl">
                {card.title}
              </h1>
              <h2 className="text-white mt-2 sm:mt-4 text-sm sm:text-lg leading-tight max-w-sm sm:max-w-2xl">
                {card.content}
              </h2>
            </div>
          </div>
        ))}
      </div>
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

export default Header;
