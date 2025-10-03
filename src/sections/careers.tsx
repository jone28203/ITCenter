import career1 from '../assets/images/fullstack.jpg';
import career2 from '../assets/images/fullstack.jpg';
import career3 from '../assets/images/fullstack.jpg';
import React from 'react';
const careerData = [
  {
    id: 1,
    position: "Senior Frontend Developer",
    description: "Chúng tôi đang tìm kiếm Frontend Developer có kinh nghiệm làm việc với React, TypeScript và các công nghệ hiện đại.",
    requirements: "3+ năm kinh nghiệm",
    location: "Hà Nội",
    image: career1,
    salary: "$1500 - $2500"
  },
  {
    id: 2,
    position: "Backend Developer",
    description: "Phát triển và tối ưu hóa hệ thống backend, làm việc với Node.js, PostgreSQL và các công nghệ cloud.",
    requirements: "2+ năm kinh nghiệm",
    location: "TP.HCM",
    image: career2,
    salary: "$1200 - $2000"
  },
  {
    id: 3,
    position: "UI/UX Designer",
    description: "Thiết kế giao diện người dùng và trải nghiệm người dùng cho các ứng dụng web và mobile.",
    requirements: "2+ năm kinh nghiệm",
    location: "Đà Nẵng",
    image: career3,
    salary: "$1000 - $1800"
  }
];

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

function FadeInOnScroll({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) {
  const [ref, inView] = useInView(0.18);
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView
          ? "none"
          : "translateY(120px) scale(0.92)",
        filter: inView ? "blur(0px)" : "blur(6px)",
        transition: `
          opacity 1.6s ${delay}ms cubic-bezier(0.23,1,0.32,1),
          transform 1.6s ${delay}ms cubic-bezier(0.23,1,0.32,1),
          filter 1.2s ${delay}ms cubic-bezier(0.23,1,0.32,1)
        `
      }}
    >
      {children}
    </div>
  );
}

const Careers:React.FC = () => {
  return (
    <section id="careers" className="relative p-0 overflow-hidden bg-white">
     
      <div className="relative z-10 bg-gradient-to-b from-blue-50 via-white to-blue-100 pt-20 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
           
              <FadeInOnScroll>
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4 tracking-tight">
                    Tuyển dụng
                  </h2>
                  <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded"></div>
                </div>
              </FadeInOnScroll>
        
        
          {/* Careers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {careerData.map((career) => (
              <div
                key={career.id}
                className="relative bg-white rounded-3xl overflow-hidden shadow-xl border-2 border-transparent hover:border-blue-400 hover:scale-105 transition-all duration-300 group"
                style={{ minHeight: 420 }}
              >
                {/* Career Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={career.image}
                    alt={career.position}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-4 py-1 rounded-full text-sm font-semibold shadow">
                    {career.salary}
                  </div>
                </div>
                {/* Career Content */}
                <div className="p-7">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-blue-700 group-hover:text-blue-900 transition-colors">
                      {career.position}
                    </h3>
                  </div>
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-600 font-semibold">
                    <span>{career.requirements}</span>
                    <span>•</span>
                    <span>{career.location}</span>
                  </div>
                  <p className="text-gray-600 mb-6 min-h-[60px] font-semibold">
                    {career.description}
                  </p>
                  <button className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-lg px-6 py-3 font-semibold shadow hover:from-blue-600 hover:to-cyan-500 transition-all">
                    Ứng tuyển ngay
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Careers;