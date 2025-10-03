import project1 from '../assets/images/duan1.jpg';
import project2 from '../assets/images/duan2.jpg';
import project3 from '../assets/images/duan3.jpg';
import React from 'react';
const projectData = [
  {
    id: 1,
    title: "Hệ thống Quản lý Doanh nghiệp",
    description: "Giải pháp tổng thể giúp doanh nghiệp số hóa quy trình, tối ưu hiệu suất làm việc.",
    image: project1,
    category: "Enterprise Solution"
  },
  {
    id: 2,
    title: "Ứng dụng Di động Thông minh",
    description: "Phát triển ứng dụng di động đa nền tảng với trải nghiệm người dùng tối ưu.",
    image: project2,
    category: "Mobile App"
  },
  {
    id: 3,
    title: "Nền tảng E-learning",
    description: "Hệ thống học trực tuyến tích hợp AI, hỗ trợ học tập cá nhân hóa.",
    image: project3,
    category: "Education Tech"
  },
  {
    id: 4,
    title: "Hệ thống Quản lý Doanh nghiệp",
    description: "Giải pháp tổng thể giúp doanh nghiệp số hóa quy trình, tối ưu hiệu suất làm việc.",
    image: project1,
    category: "Enterprise Solution"
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-50">
      {/* Hiệu ứng hiện khi scroll đến section - Intersection Observer */}
      {(() => {
        // Custom hook để kiểm tra element có trong viewport không
       
        function useInView(threshold = 0.2) {
          const ref = React.useRef<HTMLDivElement>(null);
          const [inView, setInView] = React.useState(false);

          React.useEffect(() => {
            const observer = new window.IntersectionObserver(
              ([entry]) => setInView(entry.isIntersecting),
              { threshold }
            );
            if (ref.current) observer.observe(ref.current);
            return () => { if (ref.current) observer.unobserve(ref.current); };
          }, [threshold]);
          return [ref, inView] as const;
        }

        // Wrapper cho hiệu ứng fade-in khi scroll đến
        function FadeInOnScroll({ children, delay = 1 }: { children: React.ReactNode, delay?: number }) {
          const [ref, inView] = useInView(0.18);
          return (
            <div
              ref={ref}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(32px)",
                transition: `opacity 5s ${delay}ms cubic-bezier(0.23,1,0.32,1), transform 5s ${delay}ms cubic-bezier(0.23,1,0.32,1)`
              }}
            >
              {children}
            </div>
          );
        }

        // Toàn bộ section sẽ ẩn, hiện khi scroll đến
        const [sectionRef] = useInView(0.15);

        return (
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

            {/* Projects Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {projectData.slice(0, 4).map((project, idx) => (
                <FadeInOnScroll key={project.id} delay={idx * 120}>
                  <div
                    className="flex flex-col group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full"
                  >
                    {/* Project Image */}
                    <div className="relative h-64 overflow-hidden flex-shrink-0">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Project Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <span className="text-sm font-semibold text-blue-600 mb-2 block">
                        {project.category}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 mb-4 font-semibold flex-1">
                        {project.description}
                      </p>
                      <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors mt-auto">
                        Xem chi tiết →
                      </button>
                    </div>
                  </div>
                </FadeInOnScroll>
              ))}
            </div>
          </div>
        );
      })()}
    </section>
  );
};

export default Projects;
