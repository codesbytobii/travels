import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import axios from "axios";
import { Editor } from "@tinymce/tinymce-react";

const Dashboard = () => {
  const [advertisements, setAdvertisements] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [destination, setDestination] = useState("");
  const [fee, setFee] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [featuredImages, setFeaturedImages] = useState<File[]>([]);
  const [existingFeaturedImageUrl, setExistingFeaturedImageUrl] = useState<string | null>(null);


  useEffect(() => {
    fetchCategories();
    fetchAdvertisements();
  }, []);

  const fetchCategories = async () => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("Authentication token missing. Please log in again.");
      return;
    }

    try {
      const response = await axios.get(
        `${window.APP_CONFIG.API_URL}/admin/get/category/advert`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCategories(response.data.data.data);
    } catch (error) {
      alert("Failed to fetch categories.");
    }
  };

  const fetchAdvertisements = async () => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("Authentication token missing. Please log in again.");
      return;
    }
  
    try {
      const response = await axios.get(
        `${window.APP_CONFIG.API_URL}/admin/get/advertisements`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
  
      // console.log("Fetched Advertisements:", response.data.data);
      setAdvertisements(response.data.data);
    } catch (error) {
      alert("Failed to fetch advertisements.");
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
      formData.append("title", title);
      formData.append("excerpt", excerpt);
      formData.append("content", content); // Here the content comes from TinyMCE
      formData.append("destination", destination);
      formData.append("fee", fee);
      formData.append("start_date", startDate);
      formData.append("end_date", endDate);
      formData.append("category_id", categoryId);
      
      if (featuredImages.length > 0) {
        // Append new file(s)
        featuredImages.forEach((file, index) => {
          formData.append(`featured_images[${index}]`, file);
        });
      } else if (existingFeaturedImageUrl) {
        // If no new file is uploaded, keep the existing image URL
        formData.append("existing_images", existingFeaturedImageUrl);
      }
  
      // featuredImages.forEach((file, index) => {
      //   if (typeof file !== "string") {
      //     // Only append new files, not existing URLs
      //     formData.append(`featured_images[${index}]`, file);
      //   }
      // });
      
  
      if (editMode && selectedId) {
        formData.append("advert_id", selectedId);
      }
  
      // Convert FormData to an object for better console logging
      const logFormData: any = {};
      formData.forEach((value, key) => {
        logFormData[key] = value;
      });
  
      // console.log("Submitting Advertisement Data:", logFormData);
  
      const url = editMode && selectedId
        ? `${window.APP_CONFIG.API_URL}/admin/update/advertisement`
        : `${window.APP_CONFIG.API_URL}/admin/create/advertisement`;
  
      await axios.post(url, formData, {
        headers: { "Content-Type": "multipart/form-data", Authorization: `Bearer ${token}`, "Accept": "*/*" }, 
      });
  
      alert(editMode ? "Advertisement updated successfully!" : "Advertisement added successfully!");
      resetForm();
      fetchAdvertisements();
    } catch (error: any) {
      if (error.response) {
        setErrorMessage(error.response.data.errors.content || error.response.data.errors.title || error.response.data.errors.excerpt || error.response.data.errors.destination || error.response.data.errors.fee || error.response.data.errors.start_date || error.response.data.errors.end_date || error.response.data.errors.category_id);
      } else {
        setErrorMessage("Failed to save advertisement. Please check your network.");
      }
    } finally {
      setLoading(false);
    }
  };
  

  const resetForm = () => {
    setTitle("");
    setExcerpt("");
    setContent(""); // Clear the content
    setDestination("");
    setFee("");
    setStartDate("");
    setEndDate("");
    setCategoryId("");
    setFeaturedImages([]);
    setIsModalOpen(false);
    setEditMode(false);
    setSelectedId(null);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFeaturedImages(Array.from(e.target.files)); // Ensure proper file handling
      setExistingFeaturedImageUrl(null);
    }
  };
  
  

  const handleEdit = (advert: any) => {
    setTitle(advert.title);
    setExcerpt(advert.excerpt);
    setContent(advert.content); // Set the content from the existing advert
    setDestination(advert.destination);
    setFee(advert.fee);
    setStartDate(advert.start_date);
    setEndDate(advert.end_date);
    setCategoryId(advert.category_id);
    setFeaturedImages([]); // Reset to avoid showing previous files
    setExistingFeaturedImageUrl(`https://travels.ffsdgroup.com/storage/${advert.featured_images}`);
    setSelectedId(advert.id);
    setEditMode(true);
    setIsModalOpen(true);
  };

  const handleDelete = async (advertId: string) => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("Authentication token missing. Please log in again.");
      return;
    }

    const confirmDelete = window.confirm("Are you sure you want to delete this advertisement?");
    if (!confirmDelete) return;

    try {
      const formData = new FormData();
      formData.append("advert_id", advertId);

      await axios.post(
        `${window.APP_CONFIG.API_URL}/admin/delete/advertisement`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Advertisement deleted successfully!");
      fetchAdvertisements(); // Refresh the list
    } catch (error) {
      alert("Failed to delete advertisement.");
    }
  };

  // Handle content change from TinyMCE
  const handleEditorChange = (newContent: string) => {
    setContent(newContent);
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
        Create Advert
      </button>

      {/* Advertisements Table */}
      <div className="bg-white p-4 shadow-md rounded-lg overflow-x-auto">
        <h2 className="text-lg font-semibold mb-4">Advertisements</h2>
        <table className="w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Title</th>
              {/* <th className="border p-2">Image</th> */}
              <th className="border p-2">Destination</th>
              <th className="border p-2">Fee</th>
              <th className="border p-2">Start Date</th>
              <th className="border p-2">End Date</th>
              <th className="border p-2">Category</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {advertisements.length > 0 ? (
              advertisements.map((advert) => (
                <tr key={advert.id} className="text-center">
                  <td className="border p-2">{advert.title}</td>
                  <td className="border p-2">{advert.destination}</td>
                  <td className="border p-2">{advert.fee}</td>
                  <td className="border p-2">{advert.start_date}</td>
                  <td className="border p-2">{advert.end_date}</td>
                  <td className="border p-2">{advert.category_id}</td>
                  <td className="border p-2">
                    <button
                      onClick={() => handleEdit(advert)}
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(advert.id)}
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
                  No advertisements found.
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
              {editMode ? "Edit Advertisement" : "Create Advertisement"}
            </h1>

            {errorMessage && (
              <div className="p-3 mb-3 text-red-700 bg-red-100 rounded-md">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">Title:</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Title" className="w-full px-3 py-2 border rounded-md" />

              <label className="block text-sm font-medium text-gray-700">Excerpt:</label>
              <input type="text" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} required placeholder="Excerpt" className="w-full px-3 py-2 border rounded-md" />

              <label className="block text-sm font-medium text-gray-700">Destination:</label>
              <input type="text" value={destination} onChange={(e) => setDestination(e.target.value)} required placeholder="Destination" className="w-full px-3 py-2 border rounded-md" />

              <label className="block text-sm font-medium text-gray-700">Fee:</label>
              <input type="text" value={fee} onChange={(e) => setFee(e.target.value)} required placeholder="Fee" className="w-full px-3 py-2 border rounded-md" />

              <label className="block text-sm font-medium text-gray-700">Start Date:</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required className="w-full px-3 py-2 border rounded-md" />

              <label className="block text-sm font-medium text-gray-700">End Date:</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required className="w-full px-3 py-2 border rounded-md" />

              <label className="block text-sm font-medium text-gray-700">Category:</label>
              <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required className="w-full px-3 py-2 border rounded-md">
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.title}</option>
                ))}
              </select>

              <label className="block text-sm font-medium text-gray-700">Featured Images:</label>
              {existingFeaturedImageUrl && !featuredImages.length && (
                <img src={existingFeaturedImageUrl} alt="Existing Image" className="w-32 h-32 object-cover mb-2" />
              )}
              <input type="file" onChange={handleFileChange} multiple className="w-full text-sm" />


              {/* TinyMCE Editor */}
              <label className="block text-sm font-medium text-gray-700">Content:</label>
              <Editor
                apiKey="owhix8rdfvcdc0l3oxqpy11lqmvorndyyj1jgbcdhpjijgh4"
                value={content}
                onEditorChange={handleEditorChange}
                init={{
                  // height: 300,
                  forced_root_block : 'div',
                  menubar: true,
                  plugins: ["advlist", "autolink", "lists", "link", "image", "charmap", "print", "preview", "anchor"],
                  toolbar: "undo redo | bold italic | alignleft aligncenter alignright | code"
                }}
                required
              />

              <div className="flex justify-between">
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full px-4 py-2 text-white rounded-lg ${loading ? "bg-gray-400" : "bg-red-600 hover:bg-red-700"}`}
                >
                  {loading ? "Submitting..." : editMode ? "Update Advert" : "Add Advert"}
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






