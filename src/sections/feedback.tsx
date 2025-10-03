import React from "react";

const feedbacks = [
  {
    id: 1,
    avatar: "/src/assets/images/nv1.jpg",
    name: "Nguyễn Văn A",
    role: "Học viên Fullstack",
    content: "Khóa học rất thực tế, giảng viên nhiệt tình, mình đã tự tin đi làm sau khi tốt nghiệp!",
  },
  {
    id: 2,
    avatar: "/src/assets/images/nv2.jpg",
    name: "Trần Thị B",
    role: "Sinh viên UI/UX",
    content: "Môi trường học tập năng động, nhiều hoạt động ngoại khóa bổ ích, mình rất hài lòng!",
  },
  {
    id: 3,
    avatar: "/src/assets/images/nv3.jpg",
    name: "Lê Văn C",
    role: "Backend Developer",
    content: "Kiến thức cập nhật, sát với thực tế doanh nghiệp, hỗ trợ tìm việc rất tốt!",
  },
];

const Feedback: React.FC = () => {
  return (
    <section
      id="feedback"
      className="relative py-20 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #e0e7ff 0%, #f0fdfa 100%)",
      }}
    >
      {/* Hiệu ứng wave chuyển tiếp trên với nhiều layer */}
      
      {/* Morphing shapes decoration */}
      <div className="absolute top-10 left-10 w-8 h-8 bg-blue-200 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute top-20 right-20 w-12 h-12 bg-cyan-200 rounded-lg opacity-20 animate-spin" style={{animationDuration: '20s'}}></div>
      <div className="absolute top-40 left-1/4 w-6 h-6 bg-blue-300 rounded-full opacity-50 animate-bounce"></div>
      <div className="absolute top-60 right-1/3 w-10 h-10 bg-cyan-300 rounded-full opacity-30 animate-ping"></div>
      
      {/* Pattern background */}
      <div className="absolute inset-0 pointer-events-none opacity-30 z-0" style={{background: "radial-gradient(circle at 80% 20%, #bae6fd 0%, transparent 70%)"}}></div>
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4 tracking-tight">
          Feedback
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {feedbacks.map((fb) => (
            <div
              key={fb.id}
              className="relative bg-white/80 backdrop-blur-lg border-2 border-transparent hover:border-blue-300 rounded-3xl shadow-2xl px-8 py-10 flex flex-col items-center text-center transition-all duration-300 hover:scale-105 group"
            >
              {/* Neon glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-400/0 to-cyan-400/0 group-hover:from-blue-400/10 group-hover:to-cyan-400/10 transition-all duration-300 blur-xl"></div>
              
              {/* Icon quote */}
              <svg className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-10" width="60" height="60" viewBox="0 0 48 48" fill="none"><path d="M16 28c0-6.627 5.373-12 12-12v-4c-8.837 0-16 7.163-16 16v4h8v-4zm16 0c0-6.627 5.373-12 12-12v-4c-8.837 0-16 7.163-16 16v4h8v-4z" fill="#38bdf8"/></svg>
              <div className="relative mb-4">
                <span className="absolute -inset-1 rounded-full bg-gradient-to-tr from-blue-400 to-cyan-300 blur"></span>
                <img
                  src={fb.avatar}
                  alt={fb.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-white relative z-10 shadow-lg"
                />
              </div>
              <h3 className="text-lg font-bold text-blue-700 mb-1">{fb.name}</h3>
              <div className="text-sm text-gray-500 mb-4">{fb.role}</div>
              <p className="text-gray-700 italic mb-2 text-base">"{fb.content}"</p>
            </div>
          ))}
        </div>
      </div>
      
     
    </section>
  );
};

export default Feedback;