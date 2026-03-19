import React, { useEffect, useState } from "react";
import Navbar from "@/components/components/navbar/Navbar";
import AboutUs from "./about/AboutUs";
import Header from "./header/Header";
import BestOffer from "./offer/BestOffer";
import Reviews from "./reviews/Reviews";
import TravelTips from "./tips/TravelTips";
import Footer from "@/components/components/footer/Footer";
import CategoriesOffer from "./offer/CategoriesOffer";
import axios from "axios";
import { ClipLoader } from "react-spinners";

interface CardData {
  id: number;
  icon: any;
  header: string;
  excerpt: string;
  content: string;
}

interface ReviewData {
  id: number;
  user_name: string;
  rating: number;
  comment: string;
  status: string;
  created_at: string;
  updated_at: string;
}

const Landing: React.FC = () => {
  const [cards, setCards] = useState<CardData[]>([]);
  const [reviews, setReviews] = useState<ReviewData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch both advertisements and reviews
    Promise.all([fetchAdvertisements(), fetchReviews()])
      .then(() => setLoading(false))
      .catch((error) => {
        console.error("Error fetching data:", error);
        setError("Failed to fetch data. Please try again later.");
        setLoading(false);
      });
  }, []);

  const fetchAdvertisements = async () => {
    try {
      const response = await axios.get(`${window.APP_CONFIG.API_URL}/get/category/advert`);
      const fetchedCards = response.data.data.data.map((ad: any) => {
        let parsedIcon = null;
        try {
          parsedIcon = JSON.parse(ad.icon);
        } catch (error) {
          // console.error("Error parsing icon JSON:", error);
        }

        return {
          id: ad.id,
          icon: parsedIcon || ad.icon,
          header: ad.title,
          excerpt: ad.excerpt || "Unknown",
          content: ad.content,
        };
      });

      setCards(fetchedCards);
    } catch (error) {
      console.error("Error fetching advertisements:", error.response?.data || error.message);
      throw error;
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`${window.APP_CONFIG.API_URL}/reviews/all`);
      // Access reviews.data from the response based on your API structure
      const fetchedReviews = response.data.reviews.data || [];
      
      // Filter only approved reviews
      const approvedReviews = fetchedReviews.filter((review: ReviewData) => 
        review.status === "approved"
      );
      
      setReviews(approvedReviews);
    } catch (error) {
      console.error("Error fetching reviews:", error.response?.data || error.message);
      // Don't throw error for reviews - we can still show the page without reviews
      console.log("Continuing without reviews data");
    }
  };

  if (loading) {
    return (
      <div style={styles.spinnerContainer}>
        <ClipLoader color="#e5302f" size={50} />
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.errorContainer}>
        <p style={styles.errorText}>{error}</p>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <Header />
      <BestOffer />
      <CategoriesOffer cards={cards} />
      <AboutUs />
      <Reviews reviews={reviews} />
      <TravelTips />
      <Footer />
    </>
  );
};

const styles = {
  spinnerContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#f5f5f5",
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

export default Landing;