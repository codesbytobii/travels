import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import PromoNavbar from "../components/components/navbar/PromoNavbar";
import Content from '../components/components/advert/Content';
import AdvertHeader from "@/components/components/advert/AdvertHeader";
import Footer from "@/components/components/footer/Footer";
import { ClipLoader } from "react-spinners"; // Import a spinner from react-spinners

interface CardData {
  id: number;
  image: any;
  header: string;
  location: string;
  amount: string;
  content: string;
  category_id: number;
  excerpt: string;
}

const AdvertMain: React.FC = () => {
  const { category_id, id } = useParams<{ category_id: string; id: string }>();
  const [cards, setCards] = useState<CardData[]>([]);
  const [loading, setLoading] = useState<boolean>(true); // Loading state

  useEffect(() => {
    const fetchAdvertisements = async (categoryId: string) => {
      try {
        const response = await axios.get(`${window.APP_CONFIG.API_URL}/get/advertisements`);
        console.log("advert data:", response.data.data);

        const filteredAds = response.data.data
          .filter((ad: any) => ad.category_id === categoryId)
          .map((ad: any) => {
            let images;
            try {
              images = JSON.parse(ad.featured_images);
            } catch (error) {
              images = ad.featured_images; // fallback in case of an error
            }

            return {
              id: ad.id,
              image: Array.isArray(images) ? images : images,
              header: ad.title,
              content: ad.content,
              location: ad.destination || "Unknown",
              amount: ad.fee ? `₦${ad.fee}` : "N/A",
              category_id: ad.category_id,
              excerpt: ad.excerpt
            };
          });

        setCards(filteredAds);
      } catch (error) {
        console.error("Error fetching advertisements:", error.response?.data || error.message);
      } finally {
        setLoading(false); // Set loading to false after fetching (whether successful or not)
      }
    };

    if (category_id) {
      fetchAdvertisements(category_id);
    } else if (id) {
      fetchAdvertisements(id);
    }
  }, [category_id, id]);

  // Display a spinner while loading
  if (loading) {
    return (
      <div style={styles.spinnerContainer}>
        <ClipLoader color="#e5302f" size={50} /> {/* Example spinner */}
      </div>
    );
  }

  // Render the page content once loading is complete
  return (
    <>
      <PromoNavbar />
      <AdvertHeader cards={cards} />
      <Content cards={cards} />
      <Footer />
    </>
  );
};

// Styles for the spinner container
const styles = {
  spinnerContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh", // Full viewport height
    backgroundColor: "#f5f5f5", // Optional: Add a background color
  },
};

export default AdvertMain;




