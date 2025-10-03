import React from "react";

const newsData = [
  {
    id: 1,
    image: "/src/assets/images/tintuc1.jpg",
    title: "Khai giảng khóa học Lập trình Web 2024",
    desc: "Trung tâm IT tổ chức khai giảng khóa học mới với nhiều ưu đãi hấp dẫn cho học viên đăng ký sớm.",
    date: "10/06/2024",
  },
  {
    id: 2,
    image: "/src/assets/images/tintuc2.jpg",
    title: "Workshop: Ứng dụng AI trong thực tiễn",
    desc: "Buổi workshop chia sẻ kiến thức về AI, Machine Learning và ứng dụng thực tế cho sinh viên.",
    date: "05/06/2024",
  },
  {
    id: 3,
    image: "/src/assets/images/tintuc3.jpg",
    title: "Sinh viên IT đạt giải thưởng quốc tế",
    desc: "Chúc mừng nhóm sinh viên xuất sắc giành giải thưởng tại cuộc thi lập trình quốc tế 2024.",
    date: "01/06/2024",
  },
];

const News: React.FC = () => {
  return (
    <section id="news" className="relative py-20 bg-gradient-to-b from-white to-blue-50 overflow-hidden">
      
      
      {/* Floating elements */}
      <div className="absolute top-10 left-5 w-4 h-4 bg-blue-200 rounded-full opacity-30 animate-bounce"></div>
      <div className="absolute top-20 right-10 w-6 h-6 bg-cyan-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute top-40 left-1/3 w-3 h-3 bg-blue-300 rounded-full opacity-50 animate-ping"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {(() => {
          // Custom hook để kiểm tra element có trong viewport không
          function useInView(threshold = 0.18) {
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

          // Wrapper cho hiệu ứng fade-in và slide-up khi scroll đến
          function FadeInOnScroll({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) {
            const [ref, inView] = useInView(0.18);
            return (
              <div
                ref={ref}
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "none" : "translateY(40px)",
                  transition: `opacity 1s ${delay}ms cubic-bezier(0.23,1,0.32,1), transform 1s ${delay}ms cubic-bezier(0.23,1,0.32,1)`
                }}
              >
                {children}
              </div>
            );
          }

          return (
            <FadeInOnScroll>
              <div className="text-center mb-14">
                <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4 tracking-tight">
                  Tin tức & Sự kiện
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded"></div>
              </div>
            </FadeInOnScroll>
          );
        })()}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {newsData.map((news) => (
            <div
              key={news.id}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl border-2 border-transparent hover:border-blue-400 hover:scale-105 hover:rotate-1 transition-all duration-300 group flex flex-col transform-gpu"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-3 py-1 rounded-full text-xs font-semibold shadow">
                  {news.date}
                </div>
                {/* Overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-blue-700 mb-2 group-hover:text-blue-900 transition-colors">
                  {news.title}
                </h3>
                <p className="text-gray-600 mb-4 flex-1 font-semibold">{news.desc}</p>
                <button className="mt-auto w-fit bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-lg px-6 py-2 font-semibold shadow hover:from-blue-600 hover:to-cyan-500 transition-all hover:scale-105">
                  Xem chi tiết
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    
    </section>
  );
};

export default News;
