import React, { useRef, useState, useEffect } from "react";
import { ProjectApi,CategoryApi } from "../../api/axios";
import type { Project } from "../../models/Project";
import type { CategoryProject } from "../../models/CategoryProject";
import { Link } from "react-router-dom";


// Custom hook để kiểm tra phần tử có trong viewport không
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );
    observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
      observer.disconnect();
    };
  }, [threshold]);

  return [ref, inView] as const;
}


function FadeInOnScroll({ children, delay = 1 }: { children: React.ReactNode; delay?: number }) {
  const [ref, inView] = useInView(0.18);
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : "translateY(32px)",
        transition: `opacity 0.8s ${delay}ms ease-out, transform 0.8s ${delay}ms ease-out`,
      }}
    > 
      {children}
    </div>
  );
}

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<CategoryProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [sectionRef] = useInView(0.15);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectData, categoryData] = await Promise.all([
          ProjectApi.getAllProjects(),
          CategoryApi.getAllCategories()
        ]);
        setProjects(projectData.data);
        setCategories(categoryData.data);
      } catch (err) {
        console.error("Lỗi khi load dữ liệu:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Hàm tìm Category Title từ categoryId
  const getCategoryTitle = (categoryId: number) => {
    const category = categories.find((c) => c.id === categoryId);
    return category ? category.title : "Không xác định";
  };
   if (projects.length === 0) {
    return (
      <section className="py-20 text-center">
        <p className="text-gray-500">Đang tải dữ liệu...</p>
      </section>
    );
  }
var projectsToShow = projects.slice(0, 4); // Hiển thị tối đa 8 dự án
  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div ref={sectionRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeInOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Dự Án Tiêu Biểu
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>
        </FadeInOnScroll>

        {loading ? (
          <p className="text-center text-gray-500">Đang tải dữ liệu...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {projectsToShow.map((project, idx) => (
              <FadeInOnScroll key={project.id} delay={idx * 120}>
                <div className="flex flex-col bg-white rounded-xl shadow-md overflow-hidden h-full">
                  {/* Project Image */}
                  <div className="relative h-64 overflow-hidden flex-shrink-0 group">
                    <img
                      src={`https://localhost:7242${project.imageUrl}`}
                      alt={project.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />

                  </div>

                  {/* Project Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-sm font-semibold text-blue-600 mb-2 block">
                      {getCategoryTitle(project.categoryId)}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{project.name}</h3>
                    <p className="text-gray-600 mb-4 font-semibold flex-1">{project.description}</p>

                    {/* chỉ hover nút mới đổi màu */}
                    <Link 
                      to={`/project/${project.id}`}
                      className="text-blue-600 font-semibold hover:text-red-700 transition-colors mt-auto"
                    >
                      Xem chi tiết →
                    </Link>
                  </div>
                  
                </div>

              </FadeInOnScroll>
            ))}
          </div>
        )}
        <div className="text-center mt-10">
          <Link
            to={"/project"}
            className=" inline-block text-blue-600 font-semibold hover:text-red-600  transition-colors "
          >
            Xem các dự án khác 
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
