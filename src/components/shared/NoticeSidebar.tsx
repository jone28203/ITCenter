import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { NoticeApi } from "../../api/axios";
import type { Notice } from "../../models/Notice";




const NoticeSidebar: React.FC = () => {

  const [notices, setNotices] = React.useState<Notice[]>([]);
  useEffect(() => { 
    const fetchNotices = async () => {
      try {
        const res = await NoticeApi.getAllNotices();
        setNotices(res.data.slice(0, 5)); // Lấy 5 thông báo mới nhất
      } catch (err) {
        console.error("Lỗi khi lấy thông báo:", err);
      }
    };
    fetchNotices();
  }, []);




  return (
    <div className="bg-white rounded-xl shadow-md p-6 ">
      <h3 className="text-lg font-bold text-orange-600 mb-4 uppercase border-b pb-2">
        Thông báo
      </h3>
      <ul className="divide-y divide-gray-200">
        {notices.map((notice) => (
          <li key={notice.id} className="py-3 flex items-start gap-3">
            <span className="bg-gray-200 text-xs font-semibold text-gray-800 px-2 py-0.5 rounded">
              {notice.categoryNoticeName}
            </span>
            <Link
              to={`/notice/${notice.id}`}
              className="text-lg text-gray-700 leading-snug hover:text-blue-600"
            >
              {notice.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NoticeSidebar;
