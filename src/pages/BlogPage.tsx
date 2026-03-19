import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import PromoNavbar from "../components/components/navbar/PromoNavbar";
import Footer from "@/components/components/footer/Footer";
import { ClipLoader } from "react-spinners";
import BlogHeader from '@/components/components/blog/BlogHeader';

interface CardData {
  id: number;
  image: any;
  title: string;
  slug: string;
  post_content: string;
  author_id: string;
  category_id: number;
  excerpt: string;
  tags: any;
}

const BlogPage: React.FC = () => {
  const { category_id, id } = useParams<{ category_id: string; id: string }>();
  const [cards, setCards] = useState<CardData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAdvertisements = async (categoryId: string) => {
      try {
        const response = await axios.get(`${window.APP_CONFIG.API_URL}/user/blogs/1`);
        // console.log("API Response:", response.data.data.title); // Log the entire response
        // console.log("Response Data Structure:", response.data.data); // Log the specific part

        // Ensure response.data.data is an array before using filter
        if (!Array.isArray(response.data.data)) {
          throw new Error("Expected an array but got something else");
        }

        const filteredAds = response.data.data
          .filter((ad: any) => ad.category_id === Number(categoryId))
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
              title: ad.title,
              slug: ad.slug,
              post_content: ad.content,
              author_id: ad.author_id,
              category_id: ad.category_id,
              excerpt: ad.excerpt,
              tags: ad.tags,
            };
          });

        setCards(filteredAds);
        // setError(null);
      } catch (error) {
        console.error("Error fetching advertisements:", error.response?.data || error.message);
        setError("Failed to fetch blog data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    if (category_id) {
      fetchAdvertisements(category_id);
    } else if (id) {
      fetchAdvertisements(id);
    }
  }, [category_id, id]);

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
        <p>{error}</p>
      </div>
    );
  }

  return (
    <>
      <PromoNavbar />
      <BlogHeader cards={cards} />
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
    color: "#e5302f",
  },
};

export default BlogPage;