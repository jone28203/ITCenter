import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Project } from "../../models/Project";
import { ProjectApi } from "../../api/axios";

const ProjectDetail: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [relatedNews, setRelatedNews] = useState<Project[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchNewsDetail = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const newsResponse = await ProjectApi.getProjectById(parseInt(id));
        setProject(newsResponse.data);

        const allNewsResponse = await ProjectApi.getAllProjects();
        const related = allNewsResponse.data
          .filter((item: Project) => item.id !== parseInt(id))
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-700 text-lg font-medium">Đang tải dự án...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-gray-100">
        <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
          <p className="text-gray-600 text-lg font-medium">Không tìm thấy dự án.</p>
          <button
            onClick={() => navigate("/project")}
            className="mt-4 inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            Quay lại danh sách dự án
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen ">
      <div className="container mx-auto px-4 ">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-3 text-sm mb-10 font-medium">
          <button
            onClick={() => navigate("/")}
            className="text-blue-600 hover:text-blue-800 transition-colors duration-200 font-semibold"
          >
            Trang chủ
          </button>
          <span className="text-gray-400">/</span>
          <button
            onClick={() => navigate("/project")}
            className="text-blue-600 hover:text-blue-800 transition-colors duration-200 font-semibold"
          >
            Dự án
          </button>
          <span className="text-gray-400">/</span>
          <span className="text-gray-700 font-semibold truncate">{project.name}</span>
        </nav>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Project Header */}
          <div className="bg-white rounded-2xl shadow-lg p-8 transform hover:shadow-xl transition-all duration-300">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
              {project.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
              <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">
                {project.categoryName}
              </span>
              <span className="text-gray-500">•</span>
              <span className="text-gray-500">
                {new Date(project.createdAt).toLocaleDateString("vi-VN")}
              </span>
            </div>
          </div>

          {/* Main Image */}
          <div className="bg-white rounded-2xl shadow-lg p-6 overflow-hidden">
            <img
              src={`https://localhost:7242${project.imageUrl}`}
              alt={project.name}
              className="w-full h-[500px] rounded-xl object-cover transform hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Project Info */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Thông tin dự án</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Khách hàng
                </h3>
                <p className="mt-2 text-gray-900 font-medium">{project.client}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Công nghệ
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies?.split(",").map((tech, index) => (
                    <span
                      key={index}
                      className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors duration-200"
                    >
                      {tech.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Project Description */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Mô tả dự án</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line text-base">
              {project.content}
            </p>
          </div>

          {/* Project Gallery */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Hình ảnh dự án</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.categoryImageUrl.map((image: any, index: number) => (
                <div
                  key={index}
                  className="group cursor-pointer"
                  onClick={() => setSelectedImage(image.url)}
                >
                  <img
                    src={`https://localhost:7242${image.url}`}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-48 rounded-xl object-cover shadow-md group-hover:shadow-xl group-hover:scale-105 transition-all duration-300"
                  />
                  <p className="mt-2 text-sm text-gray-600 text-center font-medium">
                    {image.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Related News */}
          {relatedNews.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Dự án liên quan</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedNews.map((relatedItem) => (
                  <div
                    key={relatedItem.id}
                    className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                    onClick={() => navigate(`/project/${relatedItem.id}`)}
                  >
                    <div className="h-48 overflow-hidden">
                      <img
                        src={`https://localhost:7242${relatedItem.imageUrl}`}
                        alt={relatedItem.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 text-lg">
                        {relatedItem.name}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-3">
                        {relatedItem.description}
                      </p>
                      <div className="flex items-center text-gray-400 text-xs mt-3">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {new Date(relatedItem.createdAt).toLocaleDateString('vi-VN')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Back Button */}
          <div className="mt-12 text-center">
            <button
              onClick={() => navigate("/project")}
              className="inline-flex items-center px-3 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300 shadow-md hover:shadow-lg"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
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

      {/* Overlay preview ảnh */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh]">
            <img
              src={`https://localhost:7242${selectedImage}`}
              alt="Preview"
              className="max-h-[90vh] object-contain rounded-xl shadow-2xl"
            />
            <button
              className="absolute top-4 right-4 text-white text-3xl font-bold bg-black/50 rounded-full w-12 h-12 flex items-center justify-center hover:bg-black/70 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;