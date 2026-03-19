import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
// import { useNavigate } from "react-router-dom";

export default function TravelTips() {
  const [slidesData, setSlidesData] = useState([]);
  // const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(`${window.APP_CONFIG.API_URL}/user/blogs/get`);
        const data = await response.json();

        const formattedData = data?.data?.data?.map((blog) => ({
          id: blog.id,
          img: `https://travels.ffsdgroup.com/storage/${blog.featured_image}`,
          title: blog.title,
          date: blog.created_at,
          description: blog.excerpt,
        })) || [];

        setSlidesData(formattedData);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="lg:mt-[10px] mt-[3rem] mb-10 px-4 w-full overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-center text-5xl font-semibold">
          Travel Tips and Advice
        </h1>
        <div className="w-full mb-4 mt-10">
          {slidesData.length > 0 ? (
            <Carousel>
              <CarouselContent>
                {slidesData.map((blog) => (
                  <CarouselItem key={blog.id} className="xl:basis-1/3 lg:basis-1/2">
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                      <img
                        src={blog.img}
                        alt={blog.title}
                        className="w-full h-64 object-cover"
                      />
                      <div className="p-4">
                        <h2 className="text-2xl text-black-600 sm:text-xl font-semibold cursor-pointer" >{blog.title}</h2>
                        {/* <h2 className="text-2xl text-black-600 sm:text-xl font-semibold cursor-pointer" onClick={() => navigate(`/blog/${blog.id}`)}>{blog.title}</h2> */}
                        <p className="text-red-600 ">
                          {new Date(blog.date).toDateString()}
                        </p>
                        <p className="text-base font-normal text-[#696969]">{blog.description}</p>
                        {/* <button
                          className="mt-4 w-full sm:w-auto bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all"
                          onClick={() => window.location.href = `/blog/${blog.id}`}
                        >
                          Learn More
                        </button> */}
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          ) : (
            <p className="text-center text-lg text-gray-500">Loading travel tips...</p>
          )}
        </div>
      </div>
    </div>
  );
}

