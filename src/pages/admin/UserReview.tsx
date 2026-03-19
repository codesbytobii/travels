import { useState, useEffect, FormEvent } from "react";
import axios from "axios";

const UserReviewsDashboard = () => {
  const [reviews, setReviews] = useState<any[]>([]);
  const [filteredReviews, setFilteredReviews] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>("all"); // "all", "pending", "approved", "rejected"

  const [userName, setUserName] = useState("");
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState("pending");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchReviews();
  }, [currentPage]); // Remove statusFilter from dependency array

  useEffect(() => {
    // Apply filter locally after reviews are fetched
    if (statusFilter === "all") {
      setFilteredReviews(reviews);
    } else {
      const filtered = reviews.filter(review => review.status === statusFilter);
      setFilteredReviews(filtered);
    }
  }, [reviews, statusFilter]);

  const fetchReviews = async () => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("Authentication token missing. Please log in again.");
      return;
    }

    try {
      const response = await axios.get(
        `${window.APP_CONFIG.API_URL}/admin/reviews/all`,
        { 
          headers: { Authorization: `Bearer ${token}` },
          params: { page: currentPage }
        }
      );

      console.log("Fetched Reviews:", response.data);
      setReviews(response.data.data || []);
      setFilteredReviews(response.data.data || []); // Initialize filtered reviews
      setTotalPages(response.data.meta?.last_page || 1);
    } catch (error) {
      alert("Failed to fetch reviews.");
    }
  };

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
      formData.append("user_name", userName);
      formData.append("rating", rating);
      formData.append("comment", comment);
      formData.append("status", status);

      if (editMode && selectedId) {
        formData.append("review_id", selectedId);
      }

      const logFormData: any = {};
      formData.forEach((value, key) => {
        logFormData[key] = value;
      });

      console.log("Submitting Review Data:", logFormData);

      let url;
      if (editMode && selectedId) {
        url = `${window.APP_CONFIG.API_URL}/admin/review/update/${selectedId}`;
      } else {
        url = `${window.APP_CONFIG.API_URL}/admin/create/review`;
      }

      await axios.post(url, formData, {
        headers: { 
          "Content-Type": "multipart/form-data", 
          Authorization: `Bearer ${token}`, 
          "Accept": "*/*" 
        }, 
      });

      alert(editMode ? "Review updated successfully!" : "Review added successfully!");
      resetForm();
      fetchReviews();
    } catch (error: any) {
      if (error.response) {
        setErrorMessage(
          error.response.data.errors?.comment || 
          error.response.data.errors?.user_name || 
          error.response.data.errors?.rating || 
          error.response.data.errors?.status || 
          "Failed to save review. Please check all fields."
        );
      } else {
        setErrorMessage("Failed to save review. Please check your network.");
      }
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setUserName("");
    setComment("");
    setRating("");
    setStatus("pending");
    setIsModalOpen(false);
    setEditMode(false);
    setSelectedId(null);
  };

  const handleEdit = (review: any) => {
    setUserName(review.user_name || "");
    setComment(review.comment || "");
    setRating(review.rating?.toString() || "");
    setStatus(review.status || "pending");
    setSelectedId(review.id.toString());
    setEditMode(true);
    setIsModalOpen(true);
  };

  const handleDelete = async (reviewId: string) => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("Authentication token missing. Please log in again.");
      return;
    }

    const confirmDelete = window.confirm("Are you sure you want to delete this review?");
    if (!confirmDelete) return;

    try {
      await axios.post(
        `${window.APP_CONFIG.API_URL}/admin/delete/review/${reviewId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Review deleted successfully!");
      fetchReviews();
    } catch (error) {
      alert("Failed to delete review.");
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75 z-50">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
          className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700"
        >
          Create Review
        </button>

        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Filter by Status:</label>
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All Reviews</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
          <span className="text-sm text-gray-600">
            Showing {filteredReviews.length} of {reviews.length} reviews
          </span>
        </div>
      </div>

      {/* Reviews Table */}
      <div className="bg-white p-4 shadow-md rounded-lg overflow-x-auto">
        <h2 className="text-lg font-semibold mb-4">User Reviews</h2>
        <table className="w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">User Name</th>
              <th className="border p-2">Rating</th>
              <th className="border p-2">Comment</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Date</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredReviews.length > 0 ? (
              filteredReviews.map((review) => (
                <tr key={review.id} className="text-center hover:bg-gray-50">
                  <td className="border p-2 font-medium">{review.user_name}</td>
                  <td className="border p-2">
                    <div className="flex justify-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`text-xl ${
                            i < Math.floor(parseFloat(review.rating || 0))
                              ? "text-yellow-500"
                              : "text-gray-300"
                          }`}
                        >
                          ★
                        </span>
                      ))}
                      <span className="ml-2 text-sm text-gray-600">({review.rating})</span>
                    </div>
                  </td>
                  <td className="border p-2 text-left max-w-xs">
                    <p className="truncate" title={review.comment}>
                      {review.comment}
                    </p>
                  </td>
                  <td className="border p-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(review.status)}`}>
                      {review.status}
                    </span>
                  </td>
                  <td className="border p-2 text-sm text-gray-600">
                    {formatDate(review.created_at)}
                  </td>
                  <td className="border p-2">
                    <div className="flex justify-center space-x-2">
                      <button
                        onClick={() => handleEdit(review)}
                        className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(review.id)}
                        className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="border p-8 text-center text-gray-500">
                  {reviews.length > 0 
                    ? `No ${statusFilter} reviews found. Try changing the filter.`
                    : "No reviews found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination - Note: This paginates ALL reviews, not filtered ones */}
        {reviews.length > 0 && statusFilter === "all" && totalPages > 1 && (
          <div className="flex justify-center mt-6">
            <div className="flex space-x-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`px-3 py-1 rounded ${
                  currentPage === 1
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                Previous
              </button>
              
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`px-3 py-1 rounded ${
                      currentPage === pageNum
                        ? "bg-red-600 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`px-3 py-1 rounded ${
                  currentPage === totalPages
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center z-40">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[600px] max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-4 text-red-600 hover:text-gray-900 text-xl"
            >
              &times;
            </button>

            <h1 className="text-2xl font-bold mb-4 text-gray-800 text-center">
              {editMode ? "Edit Review" : "Create Review"}
            </h1>

            {errorMessage && (
              <div className="p-3 mb-3 text-red-700 bg-red-100 rounded-md">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">User Name:</label>
                <input 
                  type="text" 
                  value={userName} 
                  onChange={(e) => setUserName(e.target.value)} 
                  required 
                  placeholder="Enter user name" 
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Rating (1-5):</label>
                <select 
                  value={rating} 
                  onChange={(e) => setRating(e.target.value)} 
                  required 
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="">Select Rating</option>
                  {[1, 2, 3, 4, 5].map((num) => (
                    <option key={num} value={num}>
                      {num} Star{num > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status:</label>
                <select 
                  value={status} 
                  onChange={(e) => setStatus(e.target.value)} 
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Comment:</label>
                <textarea 
                  value={comment} 
                  onChange={(e) => setComment(e.target.value)} 
                  required 
                  placeholder="Enter review comment" 
                  rows={4}
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" 
                />
              </div>

              <div className="flex justify-between pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className={`px-6 py-2 text-white rounded-lg transition-colors ${
                    loading 
                      ? "bg-gray-400 cursor-not-allowed" 
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                >
                  {loading ? "Submitting..." : editMode ? "Update Review" : "Add Review"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserReviewsDashboard;