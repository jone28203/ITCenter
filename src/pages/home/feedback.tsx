import React, { useEffect, useState } from "react";
import { FeedbackApi } from "../../api/axios";

interface FeedbackItem {
  id: number;
  name: string;
  content: string;
  role: string;
  rating: number; // Added rating field
}

const Feedback: React.FC = () => {
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [formData, setFormData] = useState({
    content: "",
    rating: 0, // Added rating to form data
  });
  const [hoveredRating, setHoveredRating] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;

  const token = localStorage.getItem("token");
  const fullName = localStorage.getItem("fullName"); 
  const role = localStorage.getItem("role");

  const fetchFeedbacks = async () => {
    try {
      const res = await FeedbackApi.getAllFeedbacks();
      setFeedbacks(res.data);
    } catch (err) {
      console.error("Lỗi load feedback:", err);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token ||role=="Admin") {
      alert("Bạn cần đăng nhập để gửi đánh giá!");
      return;
    }
    if (formData.rating === 0) {
      alert("Vui lòng chọn số sao đánh giá!");
      return;
    }

    try {
      const data = new FormData();
      data.append("content", formData.content);
      data.append("name", fullName || "");
      data.append("role", role || "");
      data.append("rating", formData.rating.toString());
      await FeedbackApi.createFeedback(data);

      setFormData({ content: "", rating: 0 });
      setHoveredRating(0);
      fetchFeedbacks();
      setCurrentPage(1);
    } catch (err) {
      console.error("Lỗi gửi feedback:", err);
    }
  };

  const totalPages = Math.ceil(feedbacks.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentFeedbacks = feedbacks.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section id="feedback" className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Đánh Giá & Góp Ý
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Chia sẻ trải nghiệm của bạn để giúp chúng tôi cải thiện!
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-xl p-8 mb-12 max-w-2xl mx-auto"
        >
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            Viết đánh giá của bạn
          </h3>

          {/* Star Rating */}
          <div className="flex items-center space-x-2 mb-6">
            <span className="text-gray-700 font-medium">Đánh giá:</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <svg
                key={star}
                className={`w-8 h-8 cursor-pointer transition-colors ${
                  (hoveredRating || formData.rating) >= star
                    ? "text-yellow-400 fill-current"
                    : "text-gray-300"
                }`}
                onClick={() => token && role!=="Admin"&& setFormData({ ...formData, rating: star })}
                onMouseEnter={() => token  && role!=="Admin" && setHoveredRating(star)}
                onMouseLeave={() => token && role!=="Admin" && setHoveredRating(0)}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>

          <textarea
            placeholder={
           role!=="Admin" && token
                ? "Viết nhận xét của bạn..."
                : "Bạn cần đăng nhập để viết đánh giá..."
            }
            value={formData.content}
            onChange={(e) =>
              setFormData({ ...formData, content: e.target.value })
            }
            className="w-full p-4 text-gray-700 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-base"
            rows={4}
            required
            disabled={!token}
          />

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              className="px-8 py-3 bg-blue-500 text-white rounded-xl   font-medium text-base transition-all duration-300 hover:bg-blue-600"
               
              
              
            >
              Gửi đánh giá
            </button>
          </div>
        </form>

        <div className="text-gray-700 mb-8 font-medium text-center">
          {feedbacks.length} đánh giá
        </div>

        {/* Feedback list */}
        <div className="grid gap-6 md:grid-cols-2">
          {currentFeedbacks.map((fb) => (
            <div
              key={fb.id}
              className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                    {fb.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-lg">
                      {fb.name}
                    </h4>
                    <p className="text-sm text-gray-500">{fb.role}</p>
                  </div>
                </div>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className={`w-5 h-5 ${
                        fb.rating >= star ? "text-yellow-400 fill-current" : "text-gray-300"
                      }`}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-gray-600 text-base leading-relaxed">
                {fb.content}
              </p>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-12 space-x-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === page
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Feedback;