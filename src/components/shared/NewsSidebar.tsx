import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type {News} from "../../models/News";
import { NewsApi } from "../../api/axios";

const NewsSidebar: React.FC = () => {

    const [newsData, setNewsData] = useState<News[]>([]);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const res = await NewsApi.getAllNews();
                setNewsData(res.data.slice(0, 5)); // Lấy 5 tin tức mới nhất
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
   
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-bold text-blue-700 mb-4 uppercase border-b pb-2">
        Tin tức - Sự kiện
      </h3>
      <ul className="divide-y divide-gray-200">
        {newsData.map((item) => (
          <li key={item.id} className="py-3">
            <span className="bg-blue-900 text-xs font-semibold text-white px-2 py-0.5 rounded">
              {item.categoryName}
            </span>
            <Link
              to={`/news/${item.id}`}
              className="text-lg text-gray-700 hover:text-blue-600 block"
            >
              {item.title}
              <div className="flex items-center text-gray-500 text-sm ">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              {new Date(item.createdAt || Date.now()).toLocaleDateString('vi-VN')}
            </div>
            <img
                        src={`https://localhost:7242${item.imageUrl}`}
                        alt={item.title}
                        className="w-full h-50 object-cover "
                      />
            </Link>
            
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NewsSidebar;
