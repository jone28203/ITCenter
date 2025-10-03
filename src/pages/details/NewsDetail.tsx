import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { NewsApi } from "../../api/axios";
import type { News } from "../../models/News";

const NewsDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [news, setNews] = useState<News | null>(null);
  const [loading, setLoading] = useState(true);
  const [relatedNews, setRelatedNews] = useState<News[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchNewsDetail = async () => {
      if (!id) return;

      try {
        setLoading(true);
        // Fetch chi tiết tin tức
        const newsResponse = await NewsApi.getNewsById(parseInt(id));
        setNews(newsResponse.data);

        // Fetch tin tức liên quan (3 tin khác)
        const allNewsResponse = await NewsApi.getAllNews();
        const related = allNewsResponse.data
          .filter((item: News) => item.id !== parseInt(id))
          .slice(0, 3);
        setRelatedNews(related);
      } catch (error) {
        console.error("Lỗi khi tải chi tiết tin tức:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNewsDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải...</p>
        </div>
      </div>
    );
  }

  if (!news) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Không tìm thấy tin tức
          </h2>
          <button
            onClick={() => navigate("/news")}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Quay lại danh sách tin tức
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen ">
      {/* Breadcrumb */}
      <div className="max-w-4xl mx-auto">
        <div className="max-w-4xl  sm:px-6 lg:px-8 ">
          <nav className="flex  space-x-2 text-sm">
            <button
              onClick={() => navigate("/")}
              className="text-blue-600 hover:text-blue-800 transition-colors duration-200 font-semibold"
            >
              Trang chủ
            </button>
            <span className="text-gray-400">/</span>
            <button
              onClick={() => navigate("/news")}
              className="text-blue-600 hover:text-blue-800 transition-colors duration-200 font-semibold"
            >
              Tin tức
            </button>
            <span className="text-gray-400">/</span>
            <span className="text-gray-700 font-semibold truncate">
              {news.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="p-8 pb-6">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              {news.title}
            </h1>
            <div className="flex items-center text-gray-500 text-sm mb-6">
              <svg
                className="w-4 h-4 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                  clipRule="evenodd"
                />
              </svg>
              {new Date(news.createdAt).toLocaleDateString("vi-VN")}
              <span className="mx-2">•</span>
              <span>Tác giả: {news.createdBy}</span>

              <span className="mx-2">•</span>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                {news.categoryName}
              </span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="px-8 mb-8">
            <div className="relative h-96 rounded-xl overflow-hidden">
              <img
                src={`https://localhost:7242${news.imageUrl}`}
                alt={news.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="px-8 pb-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 mb-6 font-medium leading-relaxed">
                {news.description}
              </p>

              {/* Nội dung chi tiết - có thể mở rộng thêm */}
              <div className="text-gray-700 leading-relaxed space-y-4">
                {news.content ? (
                  <div
                    className="max-w-none [&>ul]:list-disc [&>ul]:pl-6 [&>ol]:list-decimal [&>ol]:pl-6 [&>li]:mb-1"
                    dangerouslySetInnerHTML={{ __html: news.content }}
                  />
                ) : (
                  <p>Nội dung chi tiết đang được cập nhật...</p>
                )}
              </div>
            </div>
          </div>
        </article>

        {/* Related News */}
        {relatedNews.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Tin tức liên quan
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedNews.map((relatedItem) => (
                <div
                  key={relatedItem.id}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => navigate(`/news/${relatedItem.id}`)}
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={`https://localhost:7242${relatedItem.imageUrl}`}
                      alt={relatedItem.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {relatedItem.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {relatedItem.description}
                    </p>
                    <div className="flex items-center text-gray-400 text-xs mt-2">
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {new Date(relatedItem.createdAt).toLocaleDateString(
                        "vi-VN"
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Back Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate("/news")}
            className="inline-flex items-center px-3 py-2  bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                clipRule="evenodd"
              />
            </svg>
            Quay lại
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;
