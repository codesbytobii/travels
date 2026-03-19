import React, { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import fallbackImage from "../../assets/img/headshot1.jpg";

interface ReviewData {
  id: number;
  user_name: string;
  rating: number;
  comment: string;
  status: string;
  created_at: string;
  updated_at: string;
}

interface CardProps {
  img?: string;
  title: string;
  description: string;
  rating: number;
  date: string;
}

const Card: React.FC<CardProps> = ({ title, description, rating }) => {
  return (
    <div className="bg-red-100 shadow-lg rounded-lg p-6 max-w-2xl mx-auto hover:shadow-2xl transition-shadow duration-300">
      
      {/* User Name */}
      <h2 className="text-xl font-semibold mb-2 text-center">
        {title}
      </h2>
      
      {/* Review Text */}
      <p className="text-gray-600 text-center text-lg">
        {description}
      </p>
      
      {/* Star Rating */}
      <div className="flex justify-center mb-4">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={`text-2xl ${
              i < rating ? 'text-yellow-500' : 'text-gray-300'
            }`}
          >
            ★
          </span>
        ))}
      </div>
    </div>
  );
};

interface CarouselCardsProps {
  reviews: ReviewData[];
}

const CarouselCards: React.FC<CarouselCardsProps> = ({ reviews }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // If no reviews from API, use fallback data
  const cards = reviews.length > 0 
    ? reviews.map(review => ({
        id: review.id,
        img: fallbackImage, // Using fallback since API doesn't provide images
        name: review.user_name,
        review: review.comment,
        rating: review.rating,
        date: review.created_at
      }))
    : [
        {
          id: 1,
          img: fallbackImage,
          name: "Osayaba Andrew Ize-Iyamu",
          review: "I had an amazing experience booking my vacation with FFSD TRAVELS. From the moment I reached out, their customer service was exceptional.",
          rating: 5,
          date: new Date().toISOString()
        },
        {
          id: 2,
          img: fallbackImage,
          name: "Olaoluwa Slawn",
          review: "I had an amazing experience booking my vacation with FFSD TRAVELS. From the moment I reached out, their customer service was exceptional.",
          rating: 5,
          date: new Date().toISOString()
        },
        {
          id: 3,
          img: fallbackImage,
          name: "Bowofoluwa Olufisayo Odunsi",
          review: "I had an amazing experience booking my vacation with FFSD TRAVELS. From the moment I reached out, their customer service was exceptional.",
          rating: 5,
          date: new Date().toISOString()
        },
      ];

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? cards.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === cards.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl mx-auto mt-10">
      <div className="relative flex items-center">
        {/* Left Button - Only show if there are multiple cards */}
        {cards.length > 1 && (
          <button
            onClick={handlePrev}
            className="absolute left-0 bg-primaryRed hover:bg-red-700 text-white font-bold p-3 rounded-full focus:outline-none z-20 shadow-lg transition-colors"
            style={{ transform: 'translateX(-50%)' }}
            aria-label="Previous review"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
        )}

        {/* Card Container */}
        <div className="overflow-hidden w-full">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {cards.map((card) => (
              <div key={card.id} className="flex-shrink-0 w-full px-4">
                <Card 
                  img={card.img} 
                  title={card.name} 
                  description={card.review} 
                  rating={card.rating}
                  date={card.date}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Button - Only show if there are multiple cards */}
        {cards.length > 1 && (
          <button
            onClick={handleNext}
            className="absolute right-0 bg-primaryRed hover:bg-red-700 text-white font-bold p-3 rounded-full focus:outline-none shadow-lg transition-colors"
            style={{ transform: 'translateX(50%)' }}
            aria-label="Next review"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        )}
      </div>
      
      {/* Dots indicator - Only show if there are multiple cards */}
      {cards.length > 1 && (
        <div className="flex justify-center mt-8 space-x-3">
          {cards.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-primaryRed w-8' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to review ${index + 1}`}
            />
          ))}
        </div>
      )}
      
      {/* Review count */}
      {/* <div className="text-center mt-4 text-gray-500 text-sm">
        Showing {cards.length} {cards.length === 1 ? 'review' : 'reviews'}
      </div> */}
    </div>
  );
};

export default CarouselCards;