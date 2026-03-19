import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Footer from "@/components/components/footer/Footer";
import Header from "../components/components/advert/Header";
import CardCarousel from "@/components/components/advert/CardCarousel";
import HolidayPackages from "@/components/components/advert/HolidayPackages";
import axios from "axios";
import PromoNavbar from "../components/components/navbar/PromoNavbar";
import { ClipLoader } from "react-spinners"; // Import a spinner from react-spinners

interface CardData {
  id: number;
  image: any;
  header: string;
  location: string;
  amount: string;
  content: string;
  category_id: number;
}

interface CategoryData {
  id: number;
  title: string;
  content: string;
  icon?: any;
}

const Advert: React.FC = () => {
  const { category_id } = useParams<{ category_id: string }>(); // Extract category_id from URL
  const [cards, setCards] = useState<CardData[]>([]);
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [loading, setLoading] = useState<boolean>(true); // Loading state
  const [error, setError] = useState<string | null>(null); // Error state

   useEffect(() => {
    if (cards.length > 0) {
      console.log("✅ Cards passed to CardCarousel:", cards);
    } else {
      console.log("🚫 No cards loaded yet.");
    }
  }, [cards]);

  useEffect(() => {
    if (category_id) {
      fetchAdvertisements(category_id);
      fetchCategory(category_id);
    }
  }, [category_id]);

  const fetchAdvertisements = async (categoryId: string) => {
    try {
      const response = await axios.get(`${window.APP_CONFIG.API_URL}/get/advertisements`);
      console.log(response.data.data)
      // Filter advertisements where category_id matches the URL param
      const filteredAds = response.data.data
        .filter((ad: any) => ad.category_id === categoryId)
        .map((ad: any) => {
          let images: any[];
          try {
            images = JSON.parse(ad.featured_images);
          } catch (error) {
            images = ad.featured_images; // fallback in case of an error
          }



          return {
            id: ad.id,
            image: Array.isArray(images) ? images[0] : images,
            header: ad.title,
            content: ad.content,
            location: ad.destination || "Unknown",
            amount: ad.fee ? `₦${ad.fee}` : "N/A",
            category_id: ad.category_id,
          };
        });
          console.log(filteredAds)

      setCards(filteredAds);
    } catch (error) {
      console.error("Error fetching advertisements:", error.response?.data || error.message);
      setError("Failed to fetch advertisements. Please try again later.");
    }
  };

  const fetchCategory = async (categoryId: string) => {
    try {
      const response = await axios.get(`${window.APP_CONFIG.API_URL}/get/category/advert`);
      
          console.log("category", response.data.data.data)
      // Filter categories that match the categoryId
      const matchedCategories = response.data.data.data
        .filter((category: any) => category.id === Number(categoryId))
        .map((category: any) => {
          let parsedIcon;
          try {
            parsedIcon = JSON.parse(category.icon);
          } catch (error) {
            parsedIcon = category.icon; // fallback if parsing fails
          }

          return {
            ...category,
            icon: parsedIcon,
          };
        });

      setCategories(matchedCategories);
    } catch (error) {
      console.error("Error fetching categories:", error.response?.data || error.message);
      setError("Failed to fetch category details. Please try again later.");
    } finally {
      setLoading(false); // Set loading to false after fetching (whether successful or not)
    }
  };

  // Display a spinner while loading
  if (loading) {
    return (
      <div style={styles.spinnerContainer}>
        <ClipLoader color="#e5302f" size={50} /> {/* Example spinner */}
      </div>
    );
  }

  // Display an error message if there's an error
  if (error) {
    return (
      <div style={styles.errorContainer}>
        <p style={styles.errorText}>{error}</p>
      </div>
    );
  }

  // Render the page content once loading is complete and no errors
  return (
    <>
      <PromoNavbar />
      <Header categories={categories} />
      <CardCarousel cards={cards} />
      <HolidayPackages />
      <Footer />
    </>
  );
};

// Styles for the spinner and error container
const styles = {
  spinnerContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh", // Full viewport height
    backgroundColor: "#f5f5f5", // Optional: Add a background color
  },
  errorContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#f5f5f5",
  },
  errorText: {
    color: "red",
    fontSize: "1.2rem",
    fontWeight: "bold",
  },
};

export default Advert;