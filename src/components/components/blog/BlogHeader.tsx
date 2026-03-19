import React from "react";

interface Card {
  id: number;
  image: string | string[]; // Image can be a single URL or an array of URLs
  title: string;
  slug: string;
  post_content: string;
  author_id: string;
  category_id: number;
  excerpt: string;
  tags: any;
}

interface BlogHeaderProps {
  cards: Card[]; // cards should be an array of Card objects
}

const BlogHeader: React.FC<BlogHeaderProps> = ({ cards }) => {
  // Use the first card for the header (or handle multiple cards as needed)
  const card = cards[0];

  // Handle image (use the first image if it's an array)
  const imageUrl = Array.isArray(card.image) ? card.image[0] : card.image;

  return (
    <header className="relative w-full">
      <div className="relative inset-0">
        {/* Fallback image in case the image fails to load */}
        <img
          src={`https://travels.ffsdgroup.com/storage/${imageUrl}`}
          alt={card.title}
          className="w-full object-contain"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/path/to/fallback-image.jpg"; // Add a fallback image
          }}
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 px-4 sm:px-6 md:px-12 text-center">
          <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-bold max-w-md sm:max-w-3xl">
            {card.title}
          </h1>
          <h2 className="text-white mt-2 sm:mt-4 text-sm sm:text-lg leading-tight max-w-sm sm:max-w-2xl bg-[#E5302f] bg-opacity-100 p-2 rounded-lg">
            {card.excerpt}
          </h2>
        </div>
      </div>
    </header>
  );
};

export default BlogHeader;