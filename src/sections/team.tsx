import member1 from '../assets/images/nv1.jpg';
import member2 from '../assets/images/nv2.jpg';
import member3 from '../assets/images/nv3.jpg';
import React from 'react';
const teamMembers = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    position: "Giám đốc Điều hành",
    image: member1
  },
  {
    id: 2,
    name: "Trần Thị B",
    position: "Trưởng phòng Kỹ thuật",
    image: member2
  },
  {
    id: 3,
    name: "Lê Văn C",
    position: "Chuyên gia Công nghệ",
    image: member3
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

// Wrapper for fade-in and slide-up effect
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
export const Team = () => {
  const [sectionRef, ] = useInView(0.12);

  return (
    <section id="team" className="relative py-20 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      {/* Hiệu ứng zigzag chuyển tiếp trên */}
    
      
      {/* Particle dots decoration */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-blue-300 rounded-full opacity-60 animate-pulse"></div>
      <div className="absolute top-32 right-20 w-3 h-3 bg-cyan-300 rounded-full opacity-40 animate-ping"></div>
      <div className="absolute top-40 left-1/4 w-1 h-1 bg-blue-400 rounded-full opacity-80"></div>
      
      {(() => {
        // Custom hook to check if element is in viewport
       
       

        // Section ref for overall fade-in
       
        return (
          <div ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Section Header */}
            <FadeInOnScroll>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4 tracking-tight">
                  Đội Ngũ Của Chúng Tôi
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded"></div>
              </div>
            </FadeInOnScroll>

            {/* Team Members Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {teamMembers.map((member, idx) => (
                <FadeInOnScroll key={member.id} delay={idx * 120}>
                  <div className="flex flex-col items-center group">
                    {/* Circular Image Container with enhanced effects */}
                    <div className="relative w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-white shadow-2xl hover:shadow-3xl transition-all duration-300 group-hover:scale-105">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full"></div>
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {/* Glow effect */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400/0 to-cyan-400/0 group-hover:from-blue-400/20 group-hover:to-cyan-400/20 transition-all duration-300 blur-xl"></div>
                    </div>
                    
                    {/* Member Info with enhanced styling */}
                    <div className="text-center">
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
        );
      })()}
      
    </section>
  );
};

export default Team;
