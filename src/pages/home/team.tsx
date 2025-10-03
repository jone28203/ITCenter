import React, { useEffect, useState } from "react";
import { TeamApi } from "../../api/axios";
import type { Team } from "../../models/Team";
function useInView(threshold = 0.18) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    if (!ref.current) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );
    observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [threshold]);

  return [ref, inView] as const;
}

function FadeInOnScroll({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [ref, inView] = useInView(0.18);
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : "translateY(40px)",
        transition: `opacity 1s ${delay}ms cubic-bezier(0.23,1,0.32,1),
                     transform 1s ${delay}ms cubic-bezier(0.23,1,0.32,1)`,
      }}
    >
      {children}
    </div>
  );
}

const TeamUser: React.FC = () => {
  const [sectionRef] = useInView(0.12);
  const [teamMembers, setTeamMembers] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const data = await TeamApi.getAllTeams();
        setTeamMembers(data.data);
      } catch (err) {
        console.error("Lỗi khi tải team:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeam();
  }, []);
  if (teamMembers.length === 0 && !loading) { 
    return (
      <section className="py-20 text-center">
        <p className="text-gray-500">Đang tải dữ liệu....</p>
      </section>
    );
  }
  return (
  <section
  id="team"
  className="relative bg-gradient-to-b from-blue-50 to-white overflow-hidden"
>
  {/* Wave */}
  <div className="mb-0">  {/* giảm khoảng cách dưới sóng */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 320"
      className="block"
    >
      <path
        fill="#0099ff"
        fillOpacity="1"
        d="M0,288L30,277.3C60,267,120,245,180,218.7C240,192,300,160,360,144C420,128,480,128,540,144C600,160,660,192,720,186.7C780,181,840,139,900,122.7C960,107,1020,117,1080,128C1140,139,1200,149,1260,149.3C1320,149,1380,139,1410,133.3L1440,128L1440,0L1410,0C1380,0,1320,0,1260,0C1200,0,1140,0,1080,0C1020,0,960,0,900,0C840,0,780,0,720,0C660,0,600,0,540,0C480,0,420,0,360,0C300,0,240,0,180,0C120,0,60,0,30,0L0,0Z"
      ></path>
    </svg>
  </div>

  {/* Các dot absolute */}
  <div className="absolute top-10 left-10 w-2 h-2 bg-blue-300 rounded-full opacity-60 animate-pulse"></div>
  <div className="absolute top-20 right-20 w-3 h-3 bg-cyan-300 rounded-full opacity-40 animate-ping"></div>
  <div className="absolute top-28 left-1/4 w-1 h-1 bg-blue-400 rounded-full opacity-80"></div>

  {/* Container */}
  <div
    ref={sectionRef}
    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 -mt-10"
  >
    {/* -mt-10 kéo nội dung lên cao hơn */}
    <FadeInOnScroll>
      <div className="text-center mb-16 -mt-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
          Đội Ngũ Của Chúng Tôi
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded"></div>
      </div>
    </FadeInOnScroll>

    {/* Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center mb-20">
      {teamMembers.map((member, idx) => (
        <FadeInOnScroll key={member.id} delay={idx * 120}>
          <div className="flex flex-col items-center text-center group">
            <div className="relative w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-white shadow-2xl hover:shadow-3xl transition-all duration-300 group-hover:scale-105">
              <img
                src={`https://localhost:7242${member.imageUrl}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                alt={member.name}
              />
            </div>
            <div>
              <h3 className="text-xl font-bold text-blue-700 mb-2 group-hover:text-blue-900 transition-colors">
                {member.name}
              </h3>
              <p className="text-gray-600 font-medium bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                {member.position}
              </p>
            </div>
          </div>
        </FadeInOnScroll>
      ))}
    </div>
  </div>
</section>


  );
};

export default TeamUser;
