import React, { useState } from 'react';
import { useEffect } from "react";
import type { Notice } from "../../models/Notice";
import { NoticeApi } from "../../api/axios";
import { useParams } from 'react-router-dom';

// Mock data - replace with actual API call


const NoticeDetail: React.FC = () => {
  
    const { id } = useParams<{ id: string }>();
     const [notices, setNotices] = useState<Notice | null>(null);
      const [loading, setLoading] = useState(true);
   useEffect(() => {
  const fetchNotice = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const res = await NoticeApi.getNoticeById(parseInt(id));
      setNotices(res.data);
    } catch (err) {
      console.error("Lỗi khi lấy thông báo:", err);
    } finally {
      setLoading(false); // nhớ tắt loading
    }
  };
  fetchNotice();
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
  if (!notices) {
    return (
      <div className="p-6 text-center text-gray-500">
        Không tìm thấy thông báo.
      </div>
    );
  }
  return (
    <div className="bg-white rounded-xl shadow-md">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <span className="bg-gray-200 text-xs font-semibold text-gray-800 px-2 py-0.5 rounded">
            {notices.categoryNoticeName}
          </span>

          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
              clipRule="evenodd"
            />
          </svg>
          {new Date(notices.createdAt).toLocaleDateString("vi-VN")}
        </div>
        <h1 className="text-2xl font-bold text-gray-900">{notices.title}</h1>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="prose max-w-none mb-8">
          <p className="text-gray-700 leading-relaxed">{notices.content}</p>
        </div>

        {/* PDF Viewer */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-4">Tài liệu đính kèm</h2>
          <div className="border border-gray-200 rounded-lg">
            <iframe
              src={`https://localhost:7242${notices.pdfUrl}`}
                className="w-full h-[400px] sm:h-[600px] md:h-[800px] rounded-lg"
              title="PDF Viewer"
            />
          </div>
          <div className="mt-4 text-right">
            <a
              href={`https://localhost:7242${notices.pdfUrl}`}
              download // gợi ý trình duyệt tải xuống
              target="_blank"
              rel="noopener noreferrer"
              
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            >
              📥 Tải về PDF
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoticeDetail;
