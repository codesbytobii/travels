import { useState, useEffect } from "react";
import axios from "axios";

const Dashboard = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);


  useEffect(() => {
    fetchCategories(currentPage);
  }, [currentPage]);

  const fetchCategories = async (page: number) => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("Authentication token missing. Please log in again.");
      return;
    }

    try {
      const response = await axios.get(
        `${window.APP_CONFIG.API_URL}/admin/enquiries/all?page=${page}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      // ✅ Log the entire response for debugging
      setCategories(response.data.data);
      setTotalPages(response.data.last_page);

    // console.log("Fetched Categories:", response.data.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
      alert("Failed to fetch categories.");
    }
  };


  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  // const handleEdit = (category: any) => {
  //   setEditingCategory(category);
  //   setTitle(category.title);
  //   setExcerpt(category.excerpt);
  //   setContent(category.content);
    
  //   // Store existing image URL
  //   setIcon([]);
  //   setExistingIconUrl(`https://travels.ffsdgroup.com/storage/${category.icon}`);
  
  //   setIsModalOpen(true);
  // };
  

  
  

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">

      {/* <button onClick={() =>{resetForm(); setEditingCategory(null); setIsModalOpen(true);}}  className="mb-4 px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700">
        Create Category
      </button> */}
      <div className="bg-white p-4 shadow-md rounded-lg overflow-x-auto">
        <h2 className="text-lg font-semibold mb-4">Advert Leads</h2>
        <table className="w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Title</th>
              <th className="border p-2">Excerpt</th>
              <th className="border p-2">Destination</th>
              <th className="border p-2">First Name</th>
              <th className="border p-2">Last Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Phone Number</th>
              <th className="border p-2">Travel Date</th>
              <th className="border p-2">Return Date</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id} className="text-center">
                <td className="border p-2">{category.title}</td>
                <td className="border p-2">{category.excerpt}</td>
                <td className="border p-2">{category.advert_destination}</td>
                <td className="border p-2">{category.user_first_name}</td>
                <td className="border p-2">{category.user_last_name}</td>
                <td className="border p-2">{category.user_email}</td>
                <td className="border p-2">{category.user_phone}</td>
                <td className="border p-2">{category.user_travel_date}</td>
                <td className="border p-2">{category.user_return_date}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination Controls */}
        <div className="flex justify-between mt-4">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-lg ${
              currentPage === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-red-600 text-white hover:bg-red-700"
            }`}
          >
            Previous
          </button>
          <span className="text-gray-700">Page {currentPage} of {totalPages}</span>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-lg ${
              currentPage === totalPages ? "bg-gray-300 cursor-not-allowed" : "bg-red-600 text-white hover:bg-red-700"
            }`}
          >
            Next
          </button>
        </div>
      </div>

      
    </div>
  );
};

export default Dashboard;








