import { useState, useEffect, FormEvent } from "react";
import axios from "axios";
import { Editor } from "@tinymce/tinymce-react";

const Dashboard = () => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [featuredImage, setFeaturedImage] = useState<File | null>(null);
  const [existingFeaturedImageUrl, setExistingFeaturedImageUrl] = useState<string | null>(null);


  useEffect(() => {
    fetchCategories();
    fetchBlog();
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
      // console.log(response.data.data)
    } catch (error) {
      alert("Failed to fetch categories.");
    }
  };

  const fetchBlog = async () => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("Authentication token missing. Please log in again.");
      return;
    }
  
    try {
      const response = await axios.get(
        `${window.APP_CONFIG.API_URL}/admin/blogs/get`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
  
      setBlogs(response.data.data.data);
    } catch (error) {
      alert("Failed to fetch blogs.");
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
      formData.append("slug", slug);
      formData.append("excerpt", excerpt);
      formData.append("post_content", content); // Here the content comes from TinyMCE
      formData.append("tags", tags);
      formData.append("category_id", categoryId);
      
      if (featuredImage) {
        formData.append("featured_image", featuredImage);
      }
       else if (existingFeaturedImageUrl) {
        // If no new file is uploaded, keep the existing image URL
        formData.append("existing_images", existingFeaturedImageUrl);
      }
  
      
  
      // if (editMode && selectedId) {
      //   formData.append("advert_id", selectedId);
      // }
  
      // Convert FormData to an object for better console logging
      const logFormData: any = {};
      formData.forEach((value, key) => {
        logFormData[key] = value;
      });
  
      // console.log("Submitting Advertisement Data:", logFormData);
  
      const url = editMode && selectedId
        ? `${window.APP_CONFIG.API_URL}/admin/blogs/update/${selectedId}`
        : `${window.APP_CONFIG.API_URL}/admin/create/blogs`;
  
      const response = await axios.post(url, formData, {
        headers: { "Content-Type": "multipart/form-data", Authorization: `Bearer ${token}`, "Accept": "*/*" },
      });

      console.log("Response Data:", response.data);
      
      alert(editMode ? "Blog updated successfully!" : "Blog added successfully!");
      resetForm();
      fetchBlog();
    } catch (error: any) {
      if (error.response) {
        setErrorMessage(error.response.data.errors.content || error.response.data.errors.title || error.response.data.errors.excerpt || error.response.data.errors.destination || error.response.data.errors.fee || error.response.data.errors.start_date || error.response.data.errors.end_date || error.response.data.errors.category_id);
      } else {
        setErrorMessage("Failed to save blogs. Please check your network.");
      }
    } finally {
      setLoading(false);
    }
  };
  

  const resetForm = () => {
    setTitle("");
    setExcerpt("");
    setContent(""); // Clear the content
    setSlug("");
    setTags(""); // Clear the content
    setCategoryId("");
    setFeaturedImage(null);
    setIsModalOpen(false);
    setEditMode(false);
    setSelectedId(null);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  if (event.target.files?.length) {
    setFeaturedImage(event.target.files[0]);
  }
};

  
  

  const handleEdit = (blog: any) => {
    setTitle(blog.title);
    setExcerpt(blog.excerpt);
    setContent(blog.content); // Set the content from the existing advert
    setSlug(blog.slug);
    setTags(blog.tags);
    setCategoryId(blog.category_id);
    setFeaturedImage(blog.featured_image); // Reset to avoid showing previous files
    setExistingFeaturedImageUrl(`https://travels.ffsdgroup.com/storage/${blog.featured_image}`);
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
      formData.append("id", blogId);

      await axios.post(
        `${window.APP_CONFIG.API_URL}/admin/blogs/delete/${blogId}`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Advertisement deleted successfully!");
      fetchBlog(); // Refresh the list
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
        Create Blog
      </button>

      {/* Blogs Table */}
      <div className="bg-white p-4 shadow-md rounded-lg overflow-x-auto">
        <h2 className="text-lg font-semibold mb-4">Blogs</h2>
        <table className="w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ID</th>
              <th className="border p-2">Title</th>
              <th className="border p-2">Excerpt</th>
              <th className="border p-2">Content</th>
              <th className="border p-2">Tags</th>
              <th className="border p-2">Image</th>
              {/* <th className="border p-2">Start Date</th> */}
              {/* <th className="border p-2">End Date</th> */}
              <th className="border p-2">Category</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.length > 0 ? (
              blogs.map((blog) => (
                <tr key={blog.id} className="text-center">
                  <td className="border p-2">{blog.id}</td>
                  <td className="border p-2">{blog.title}</td>
                  <td className="border p-2">{blog.excerpt}</td>
                  <td className="border p-2">{blog.post_content}</td>
                  <td className="border p-2">{blog.tags}</td>
                  <td className="border p-2">
                    <img
                      src={`https://travels.ffsdgroup.com/storage/${blog.	featured_image}`}
                      alt={blog.title}
                      className="w-full h-48 object-cover"
                    />
                  </td>
                  <td className="border p-2">{blog.category_id}</td>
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
                  No Blogs found.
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
              <label className="block text-sm font-medium text-gray-700">Title:</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Title" className="w-full px-3 py-2 border rounded-md" />

              <label className="block text-sm font-medium text-gray-700">Excerpt:</label>
              <input type="text" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} required placeholder="Excerpt" className="w-full px-3 py-2 border rounded-md" />

              <label className="block text-sm font-medium text-gray-700">Slug:</label>
              <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} required placeholder="Slug" className="w-full px-3 py-2 border rounded-md" />

              <label className="block text-sm font-medium text-gray-700">Tags:</label>
              <input type="text" value={tags} onChange={(e) => setTags(e.target.value)} required placeholder="Tags" className="w-full px-3 py-2 border rounded-md" />

              <label className="block text-sm font-medium text-gray-700">Category:</label>
              <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required className="w-full px-3 py-2 border rounded-md">
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>

              <label className="block text-sm font-medium text-gray-700">Featured Image:</label>
              {existingFeaturedImageUrl && !featuredImage && (
                <img src={existingFeaturedImageUrl} alt="Existing Image" className="w-32 h-32 object-cover mb-2" />
              )}
              <input type="file" onChange={handleFileChange} className="w-full text-sm" />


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
                  {loading ? "Submitting..." : editMode ? "Update Blog" : "Add Blog"}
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






