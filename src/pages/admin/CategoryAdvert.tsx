import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import axios from "axios";

const Dashboard = () => {
  const [title, setTitle] = useState("");
  const [icon, setIcon] = useState<File[]>([]);
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [existingIconUrl, setExistingIconUrl] = useState<string | null>(null);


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
        `${window.APP_CONFIG.API_URL}/admin/get/category/advert?page=${page}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      // ✅ Log the entire response for debugging
      setCategories(response.data.data.data);
      setTotalPages(response.data.data.last_page);

    } catch (error) {
      console.error("Error fetching categories:", error);
      alert("Failed to fetch categories.");
    }
  };

  const handleDelete = async (categoryId: number) => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("Authentication token missing. Please log in again.");
      return;
    }

    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        const response = await axios.post(
          `${window.APP_CONFIG.API_URL}/admin/delete/category/advert`,
          { category_id: categoryId }, // Send category_id in the request body
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (response.data.success) {
          alert("Category deleted successfully!");
          fetchCategories(currentPage); // Refresh the list
        } else {
          alert("Failed to delete category.");
        }
      } catch (error) {
        console.error("Error deleting category:", error);
        alert("Failed to delete category.");
      }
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

  const handleEdit = (category: any) => {
    setEditingCategory(category);
    setTitle(category.title);
    setExcerpt(category.excerpt);
    setContent(category.content);
    
    // Store existing image URL
    setIcon([]);
    setExistingIconUrl(`https://travels.ffsdgroup.com/storage/${category.icon}`);
  
    setIsModalOpen(true);
  };
  

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
  
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("Authentication token missing. Please log in again.");
      setLoading(false);
      return;
    }
  
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("excerpt", excerpt);
      formData.append("content", content);
  
      if (icon.length > 0) {
        icon.forEach((file, index) => {
          formData.append(`icons[${index}]`, file);
        });
      } else if (existingIconUrl) {
        formData.append("existing_icon", existingIconUrl);
      }
  
      if (editingCategory) {
        formData.append("category_id", editingCategory.id);
      }
  
      const url = editingCategory
        ? `${window.APP_CONFIG.API_URL}/admin/update/category/advert/${editingCategory.id}`
        : `${window.APP_CONFIG.API_URL}/admin/create/category/advert`;
  
      const response = await axios.post(url, formData, {
        headers: { "Content-Type": "multipart/form-data", Authorization: `Bearer ${token}` },
      });
  
      if (response.data.success) {
        alert(editingCategory ? "Category updated successfully!" : "Category added successfully!");
      } else {
        alert("Something went wrong. Please try again.");
      }
  
      setTitle("");
      setIcon([]);
      setExistingIconUrl(null);
      setExcerpt("");
      setContent("");
      setIsModalOpen(false);
      setEditingCategory(null);
      fetchCategories(currentPage);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to submit category.");
    } finally {
      setLoading(false);
    }
  };
  
  

  const resetForm = () => {
    setTitle("");
    setExcerpt("");
    setContent("");
    setIcon([]);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setIcon(Array.from(e.target.files));
      setExistingIconUrl(null); // Remove existing image preview when new file is selected
    }
  };
  

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      {loading && (
  <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75 z-50">
    <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
  </div>
)}

      <button onClick={() =>{resetForm(); setEditingCategory(null); setIsModalOpen(true);}}  className="mb-4 px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700">
        Create Category
      </button>
      <div className="bg-white p-4 shadow-md rounded-lg overflow-x-auto">
        <h2 className="text-lg font-semibold mb-4">Categories</h2>
        <table className="w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Title</th>
              <th className="border p-2">Icon</th>
              <th className="border p-2">Excerpt</th>
              <th className="border p-2">Content</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id} className="text-center">
                <td className="border p-2">{category.title}</td>
                <td className="border p-2">
                <img
                      src={`https://travels.ffsdgroup.com/storage/${category.icon[0]}`}
                      alt={category.header}
                      className="w-full h-48 object-cover"
                    />
                </td>

                <td className="border p-2">{category.excerpt}</td>
                <td className="border p-2">{category.content}</td>
                <td className="border p-2">
                  <button onClick={() => handleEdit(category)} className="px-2 py-1 bg-blue-600 text-white rounded">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(category.id)} className="ml-2 px-2 py-1 bg-red-600 text-white rounded">
                    Delete
                  </button>
                </td>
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

      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[600px] max-h-[80vh] overflow-y-auto relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-4 text-red-600 hover:text-gray-900 text-xl"
            >
              &times;
            </button>
            <h1 className="text-xl font-bold mb-4 text-gray-800 text-center">{editingCategory ? "Edit Category" : "Create Category"}</h1>

            {errorMessage && (
              <div className="p-3 mb-3 text-red-700 bg-red-100 rounded-md">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">Title:</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="Title"
                className="w-full px-3 py-2 border rounded-md"
              />
              <label className="block text-sm font-medium text-gray-700">Icon:</label>
{existingIconUrl && !icon.length && (
  <img src={existingIconUrl} alt="Existing Icon" className="w-32 h-32 object-cover mb-2" />
)}
<input type="file" onChange={handleFileChange} multiple className="w-full text-sm" />

              <label className="block text-sm font-medium text-gray-700">Excerpt:</label>
              <input
                type="text"
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                required
                placeholder="Excerpt"
                className="w-full px-3 py-2 border rounded-md"
              />
              <label className="block text-sm font-medium text-gray-700">Content:</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                placeholder="Content"
                className="w-full px-3 py-2 border rounded-md"
                rows={4}
              />
              <div className="flex justify-between">
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full px-4 py-2 text-white rounded-lg ${
                    loading ? "bg-gray-400" : "bg-red-600 hover:bg-red-700"
                  }`}
                >
                  {loading ? "Submitting..." : editingCategory ? "Update Category" : "Add Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;








