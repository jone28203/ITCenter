import React, { useEffect, useState } from "react";
import { AboutApi } from "../../api/axios";
import type { About } from "../../models/About";

const AboutDetailLayout: React.FC = () => {
   const [abouts, setAbouts] = useState<About[]>([]);
  useEffect(() => {
    window.scrollTo(0, 0);
   const fetchAbouts = async () => {
         try {
           const res = await AboutApi.getAllAbouts();
           setAbouts(res.data);
         } catch (error) {
           console.error("Lỗi khi lấy about:", error);
         }
       };
       fetchAbouts();
     }, []);

     const main =abouts[0];
  return (
    
      <div className="bg-white rounded-xl shadow-md p-8 space-y-8">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
            Giới thiệu chung
          </h2>
          <div className="w-16 h-1 bg-blue-600 rounded"></div>
        </div>

        {/* Strengths */}
        <div>
          <h3 className="text-xl font-semibold text-blue-700 mb-3 uppercase tracking-wide">
            Các thế mạnh
          </h3>
          <p className="list-disc text-gray-700 leading-relaxed mb-4 pl-5">
            {main?.strongPoint.split('\n').map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </p>
        </div>

        {/* Projects */}
        <div>
          <h3 className="text-xl font-semibold text-blue-700 mb-3 uppercase tracking-wide">
            Kinh nghiệm và các dự án
          </h3>
          <p className="list-disc text-gray-700 leading-relaxed mb-4 pl-5">
            {main?.experience.split('\n').map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </p>
        </div>
      </div>
   
  );
};

export default AboutDetailLayout;
           