import React, { useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { useNavigate } from "react-router-dom";

interface CardData {
  id: number;
  category_id: number;
  image: any;
  header: string;
  location: string;
  amount: string;
  content: string;
}

interface CardCarouselProps {
  cards: CardData[];
}

const CardCarousel: React.FC<CardCarouselProps> = ({ cards }) => {
  const navigate = useNavigate();

  console.log("cards", cards)
  // const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null);
  const [formData, setFormData] = useState({
    Fname: "",
    Lname: "",
    email: "",
    travel_date: "",
    return_date: "",
    referer: "",
    phone: "",
    advert_id: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleCloseForm = () => {
    setSelectedCard(null);
    setFormData({
      Fname: "",
      Lname: "",
      email: "",
      travel_date: "",
      return_date: "",
      referer: "",
      phone: "",
      advert_id: "",
    });
    setError(null);
    setSuccess(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const referer = import.meta.env.VITE_APP_REFERER;
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch(
        `${window.APP_CONFIG.API_URL}/enquiry`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            referer,
            advert_id: selectedCard?.id, 
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit enquiry.");
      }

      setSuccess("Your enquiry has been submitted successfully.");
      setFormData({
        Fname: "",
        Lname: "",
        email: "",
        travel_date: "",
        return_date: "",
        referer: "",
        phone: "",
        advert_id: "",
      });
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto my-10">

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 p-2 sm:p-4">
  {cards.map((card) => (
    <div
      key={card.id}
      className="bg-white rounded-lg shadow-md sm:shadow-lg overflow-hidden"
    >
      <div className="p-3 sm:p-4">
        <h2 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">{card.header}</h2>
        <p className="text-gray-600 text-sm sm:text-base mb-1 sm:mb-2" style={{ whiteSpace: "pre-line" }}>
          {`₦${Number(card.amount.replace(/[^\d.-]/g, "")).toLocaleString()}`}
        </p>

        <button
          className="mt-3 sm:mt-4 bg-red-600 text-white px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg hover:bg-red-700 transition-colors w-full sm:w-auto"
          onClick={() => navigate(`/promo/${card.category_id}/${card.id}`)}
        >
          Learn More
        </button>
      </div>
    </div>
  ))}
</div>


      {/* <button
        onClick={prevSlide}
        className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
      >
        <ChevronLeftIcon className="h-6 w-6 text-gray-700" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
      >
        <ChevronRightIcon className="h-6 w-6 text-gray-700" />
      </button> */}

      {selectedCard && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[600px] max-h-[80vh] overflow-y-auto relative">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">
                Contact Us about {selectedCard.header}
              </h2>
              <button
                onClick={handleCloseForm}
                className="text-red-600 hover:text-red-900"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <label className="block text-sm font-medium text-gray-700">
                First Name:
              </label>
              <input
                name="Fname"
                value={formData.Fname}
                onChange={handleChange}
                type="text"
                className="w-full p-2 border rounded-lg mb-4"
                placeholder="First Name"
              />
              <label className="block text-sm font-medium text-gray-700">
                Last Name:
              </label>
              <input
                name="Lname"
                value={formData.Lname}
                onChange={handleChange}
                type="text"
                className="w-full p-2 border rounded-lg mb-4"
                placeholder="Last Name"
              />
              <label className="block text-sm font-medium text-gray-700">
                Email:
              </label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                className="w-full p-2 border rounded-lg mb-4"
                placeholder="Email"
              />
              <label className="block text-sm font-medium text-gray-700">
                Travel Date:
              </label>
              <input
                name="travel_date"
                value={formData.travel_date}
                onChange={handleChange}
                type="date"
                className="w-full p-2 border rounded-lg mb-4"
              />
              <label className="block text-sm font-medium text-gray-700">
                Return Date:
              </label>
              <input
                name="return_date"
                value={formData.return_date}
                onChange={handleChange}
                type="date"
                className="w-full p-2 border rounded-lg mb-4"
              />
              <label className="block text-sm font-medium text-gray-700">
                Phone Number:
              </label>
              {/* <input name="referer" value={formData.referer} onChange={handleChange} type="text" className="w-full p-2 border rounded-lg mb-4" placeholder="Referer" /> */}
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                type="text"
                className="w-full p-2 border rounded-lg mb-4"
                placeholder="Phone Number"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
              {error && <p className="text-red-600 mt-2">{error}</p>}
              {success && <p className="text-green-600 mt-2">{success}</p>}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CardCarousel;
