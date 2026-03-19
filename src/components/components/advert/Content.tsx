import React, { useState } from "react";
import {
  XMarkIcon,
} from "@heroicons/react/24/solid";

interface CardData {
  id: number;
  category_id: number;
  image: any;
  header: string;
  location: string;
  amount: string;
  content: string;
}

interface ContentProps {
  cards: CardData[];
}

const Content: React.FC<ContentProps> = ({ cards }) => {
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


  const handleOpenForm = (card: CardData) => {
    setSelectedCard(card);
  };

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
  
    const submissionData = {
      ...formData,
      referer,
      advert_id: selectedCard?.id, // Attach the advert ID dynamically
    };
  
    // console.log("Submitting form data:", submissionData);
  
    try {
      const response = await fetch(
        `${window.APP_CONFIG.API_URL}/enquiry`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submissionData),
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
    <>
      
      <div className="mb-10 px-4 w-full h-auto">
        <div className="flex lg:flex-row flex-col justify-between gap-10 section-width lg:items-start items-center">
          {cards.map((card, index) => (
            <div key={index} className="flex lg:flex-row flex-col justify-between gap-10 section-width lg:items-start items-center">
            <div className="w-full flex flex-col gap-3">
              <h1 className="text-[#E5302f] font-bold">
              {card.header}
              </h1>
              <h3 className="font-bold">
                Price: {`₦${Number(card.amount.replace(/[^\d.-]/g, "")).toLocaleString()}`}
              </h3>
              {/* <div className="font-medium"  style={{whiteSpace: "pre-line"}} dangerouslySetInnerHTML={{ __html: card.content }} /> */}
              <div
  className="font-medium"
  style={{ whiteSpace: "pre-line" }}
>
  <div
    style={{
      // paddingLeft: "20px", // Indent the list
    }}
    dangerouslySetInnerHTML={{ __html: card.content }}
  />
  <style>
    {`
      div ul {
        padding-left: 20px;
      }
      
      div li {
        list-style-type: disc;
        // margin-bottom: 4px;
        line-height: 1px;
      }
    `}
  </style>
</div>

              <button className="w-[130px] p-4 border-2 border-[#e52f2fc3] text-[#E5302f] font-bold" onClick={() => handleOpenForm(card)} >
                Book Now
              </button>
            </div>
          </div>
          ))}
        </div>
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
    </>
  );
};

export default Content;
