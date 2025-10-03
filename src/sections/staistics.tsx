import { useState, useEffect, useRef } from 'react';
import { FaUsers, FaLaptopCode, FaCertificate, FaHandshake } from 'react-icons/fa';
import CountUp from 'react-countup';

const stats = [
  {
    id: 1,
    number: 150,
    title: "Nhân viên",
    icon: FaUsers,
  },
  {
    id: 2,
    number: 200,
    title: "Dự án đã hoàn thành",
    icon: FaLaptopCode,
  },
  {
    id: 3,
    number: 50,
    title: "Chứng chỉ & Giải thưởng",
    icon: FaCertificate,
  },
  {
    id: 4,
    number: 100,
    title: "Đối tác",
    icon: FaHandshake,
  },
];

const Statistics :React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Ngừng quan sát sau khi section hiển thị để tối ưu hiệu suất
          if (sectionRef.current) {
            observer.unobserve(sectionRef.current);
          }
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* Thêm CSS tùy chỉnh cho animation count */}
      <style>
        {`
          @keyframes count {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-count {
            animation: count 2s ease-out forwards;
          }
        `}
      </style>
      <section
        ref={sectionRef}
        className="py-20 bg-blue-600"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="text-center text-white"
              >
                <div className="flex justify-center mb-4">
                  <stat.icon className="text-4xl md:text-5xl opacity-80" />
                </div>
                <div
                  className={`text-4xl md:text-5xl font-bold mb-2 ${
                    isVisible ? 'animate-count' : 'opacity-0 translate-y-5'
                  }`}
                >
                  {isVisible ? (
                    <CountUp end={stat.number} duration={2} suffix="+" />
                  ) : (
                    '0+'
                  )}
                </div>
                <div className="text-sm md:text-base font-medium opacity-80">
                  {stat.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Statistics;