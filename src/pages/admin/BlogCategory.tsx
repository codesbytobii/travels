import { useState, useEffect, FormEvent } from "react";
import axios from "axios";
// import { Editor } from "@tinymce/tinymce-react";

const Dashboard = () => {
  // const [blogs, setBlogs] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchCategories();
    // fetchBlog();
  }, []);

  const fetchCategories = async () => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("Authentication token missing. Please log in again.");
      return;
    }

    try {
      const response = await axios.get(
        `${window.APP_CONFIG.API_URL}/admin/blog/categories`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCategories(response.data.data);
    } catch (error) {
      alert("Failed to fetch categories.");
    }
  };

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
  
    const token = localStorage.getItem("userToken");
    if (!token) {
      setErrorMessage("Authentication token missing. Please log in again.");
      setLoading(false);
      return;
    }
  
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
  
      // Convert FormData to an object for better console logging
      const logFormData: any = {};
      formData.forEach((value, key) => {
        logFormData[key] = value;
      });
  
      const url = editMode && selectedId
        ? `${window.APP_CONFIG.API_URL}/admin/blog/update/categories/${selectedId}`
        : `${window.APP_CONFIG.API_URL}/admin/create/blog/categories`;
  
      const response = await axios.post(url, formData, {
        headers: { "Content-Type": "multipart/form-data", Authorization: `Bearer ${token}`, "Accept": "*/*" },
      });

      console.log("Response Data:", response.data);
      
      alert(editMode ? "Blog Category updated successfully!" : "Blog Category added successfully!");
      resetForm();
      fetchCategories();
    } catch (error: any) {
      if (error.response) {
        setErrorMessage(error.response.data.errors.content || error.response.data.errors.title || error.response.data.errors.excerpt || error.response.data.errors.destination || error.response.data.errors.fee || error.response.data.errors.start_date || error.response.data.errors.end_date || error.response.data.errors.category_id);
      } else {
        setErrorMessage("Failed to save blog category. Please check your network.");
      }
    } finally {
      setLoading(false);
    }
  };
  

  const resetForm = () => {
    setName("");
    setDescription("");
    setIsModalOpen(false);
    setEditMode(false);
    setSelectedId(null);
  };

  const handleEdit = (blog: any) => {
    setName(blog.name);
    setDescription(blog.description);
    setSelectedId(blog.id);
    setEditMode(true);
    setIsModalOpen(true);
  };

  const handleDelete = async (blogId: string) => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("Authentication token missing. Please log in again.");
      return;
    }

    const confirmDelete = window.confirm("Are you sure you want to delete this advertisement?");
    if (!confirmDelete) return;

    try {
      const formData = new FormData();
      // formData.append("id", blogId);

      await axios.post(
        `${window.APP_CONFIG.API_URL}/admin/blog/delete/categories/${blogId}`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Advertisement deleted successfully!");
      fetchCategories(); // Refresh the list
    } catch (error) {
      alert("Failed to delete advertisement.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      {loading && (
  <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75 z-50">
    <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
  </div>
)}

      <button
        onClick={() => {
          resetForm();
          setIsModalOpen(true);
        }}
        className="mb-4 px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700"
      >
        Create Blog Category
      </button>

      {/* Blogs Table */}
      <div className="bg-white p-4 shadow-md rounded-lg overflow-x-auto">
        <h2 className="text-lg font-semibold mb-4">Blogs</h2>
        <table className="w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ID</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Created</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.length > 0 ? (
              categories.map((blog) => (
                <tr key={blog.id} className="text-center">
                  <td className="border p-2">{blog.id}</td>
                  <td className="border p-2">{blog.name}</td>
                  <td className="border p-2">{blog.description}</td>
                  <td className="border p-2">{blog.created_at}</td>
                  <td className="border p-2">
                    <button
                      onClick={() => handleEdit(blog)}
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(blog.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="border p-2 text-center text-gray-500">
                  No Blog Categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[600px] max-h-[80vh] overflow-y-auto relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-4 text-red-600 hover:text-gray-900 text-xl"
            >
              &times;
            </button>

            <h1 className="text-2xl font-bold mb-4 text-gray-800 text-center">
              {editMode ? "Edit Blog" : "Create Blog"}
            </h1>

            {errorMessage && (
              <div className="p-3 mb-3 text-red-700 bg-red-100 rounded-md">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">Name:</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Name" className="w-full px-3 py-2 border rounded-md" />

              <label className="block text-sm font-medium text-gray-700">Description:</label>
              <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} required placeholder="Description" className="w-full px-3 py-2 border rounded-md" />

              

              <div className="flex justify-between">
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full px-4 py-2 text-white rounded-lg ${loading ? "bg-gray-400" : "bg-red-600 hover:bg-red-700"}`}
                >
                  {loading ? "Submitting..." : editMode ? "Update Blog Category" : "Add Blog Category"}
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






