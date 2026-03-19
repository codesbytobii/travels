import { BASE_URL } from "@/config/api";
import React from "react";
import { useNavigate } from "react-router-dom";

interface CardData {
  id: number;
  icon: any;
  header: string;
  excerpt: string;
  content: string;
}

interface CategoriesOfferProps {
  cards: CardData[];
}

const CategoriesOffer: React.FC<CategoriesOfferProps> = ({ cards }) => {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-6xl mx-auto my-6 px-4">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {cards.map((card) => (
      <div
        key={card.id}
        className="bg-white rounded-xl shadow-md overflow-hidden transition-transform transform hover:scale-105"
      >
        <img
          src={`${BASE_URL}/storage/${card.icon[0]}`}
          alt={card.header}
          className="w-full object-contain"
        />
        <div className="p-4">
          <h2 className="text-lg text-red-600 sm:text-xl font-bold">{card.header}</h2>
          <p className="text-black-600 text-sm sm:text-base mb-2 font-bold">{card.excerpt}</p>
          <p className=" text-black-600">{card.content}</p>
          <button
            className="mt-4 w-full sm:w-auto bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all"
            onClick={() => navigate(`/promo/${card.id}`)}
          >
            Learn More
          </button>
        </div>
      </div>
    ))}
  </div>
</div>

  );
};

export default CategoriesOffer;
