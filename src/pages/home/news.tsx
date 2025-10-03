import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { NewsApi } from "../../api/axios";
import type { News } from "../../models/News";

function useInView(threshold = 0.18) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [threshold]);
  return [ref, inView] as const;
}

function FadeInOnScroll({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const [ref, inView] = useInView(0.18);
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : "translateY(40px)",
        transition: `opacity 1s ${delay}ms cubic-bezier(0.23,1,0.32,1), transform 1s ${delay}ms cubic-bezier(0.23,1,0.32,1)`,
      }}
    >
      {children}
    </div>
  );
}

const NewsUser: React.FC = () => {
  const navigate = useNavigate();
  const [newsData, setNewsData] = useState<News[]>([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await NewsApi.getAllNews();
        setNewsData(res.data);
      } catch (error) {
        console.error("Lỗi khi tải tin tức:", error);
      }
    };
    fetchNews();
  }, []);

  if (newsData.length === 0) {
    return (
      <section className="py-20 text-center">
        <p className="text-gray-500">Đang tải dữ liệu...</p>
      </section>
    );
  }

  // Chỉ lấy 3 tin đầu tiên
  const latestNews = newsData.slice(0, 3);

  return (
    <section
      id="news"
      className="relative py-20 bg-gradient-to-b from-white to-blue-50 overflow-hidden"
    >
      {/* Floating elements */}
      <div className="absolute top-10 left-5 w-4 h-4 bg-blue-200 rounded-full opacity-30 animate-bounce"></div>
      <div className="absolute top-20 right-10 w-6 h-6 bg-cyan-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute top-40 left-1/3 w-3 h-3 bg-blue-300 rounded-full opacity-50 animate-ping"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeInOnScroll>
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
              Tin tức & Sự kiện
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded"></div>
          </div>
        </FadeInOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {latestNews.map((news) => (
            <div
              key={news.id}
              className="bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col"
            >
              {/* Hình ảnh */}
              <div className="relative h-56 overflow-hidden group">
                <img
                  src={`https://localhost:7242${news.imageUrl}`}
                  alt={news.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Nội dung */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-blue-700 mb-2 group-hover:text-blue-900 transition-colors">
                  {news.title}
                </h3>
                <p className="text-gray-600 mb-4 flex-1 font-semibold">
                  {news.description}
                </p>
                <button 
                  onClick={() => navigate(`/news/${news.id}`)}
                  className="mt-auto w-fit bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-lg px-6 py-2 font-semibold shadow hover:from-blue-600 hover:to-cyan-500 transition-all hover:scale-105"
                >
                  Xem chi tiết
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Link xem thêm */}
        <div className="text-center mt-10">
          <button
            onClick={() => navigate("/news")}
            className="inline-block text-blue-600 font-semibold hover:text-blue-800 transition-colors"
          >
            Xem thêm tin tức →
          </button>
        </div>
      </div>
    </section>
  );
};

export default NewsUser;
