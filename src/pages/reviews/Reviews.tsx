import React from 'react';
import CarouselCards from './CarouselCards';

interface ReviewData {
  id: number;
  user_name: string;
  rating: number;
  comment: string;
  status: string;
  created_at: string;
  updated_at: string;
}

interface ReviewsProps {
  reviews: ReviewData[];
}

const Reviews: React.FC<ReviewsProps> = ({ reviews }) => {
  return (
    <div className="bg-white min-h-screen flex items-center justify-center py-12">
      <div className="section-width">
        <h1 className="text-center text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-800">
          Client Reviews
        </h1>
        <h2 className="text-center m-auto text-base md:text-lg font-medium mt-4 text-gray-600 max-w-2xl">
          Discover What Our Clients Have to Say About Their Experiences
        </h2>
        <CarouselCards reviews={reviews} />
      </div>
    </div>
  );
};

export default Reviews;