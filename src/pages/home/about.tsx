import React, { useEffect, useState } from "react";
import { AboutApi } from "../../api/axios";
import type { About } from "../../models/About";
import { Link } from "react-router-dom";


// Zoom effect
function ZoomInOnScroll({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);
  return (
    <div
      ref={ref}
      style={{
        transform: inView ? "scale(1)" : "scale(0.92)",
        opacity: inView ? 1 : 0,
        transition: "transform 1s cubic-bezier(0.23,1,0.32,1), opacity 1s",
      }}
      className="w-full h-full"
    >
      {children}
    </div>
  );
}

// Slide effect
function SlideInFromRight({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);
  return (
    <div
      ref={ref}
      style={{
        transform: inView ? "translateX(0)" : "translateX(80px)",
        opacity: inView ? 1 : 0,
        transition: "transform 1s cubic-bezier(0.23,1,0.32,1), opacity 1s",
      }}
    >
      {children}
    </div>
  );
}

const AboutPage: React.FC = () => {
  const [abouts, setAbouts] = useState<About[]>([]);

  useEffect(() => {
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

  if (abouts.length === 0) {
    return (
      <section className="py-20 text-center">
        <p className="text-gray-500">Đang tải dữ liệu...</p>
      </section>
    );
  }

const main = abouts[0];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center animate-jump-in">
          {/* Image Column */}
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
            <ZoomInOnScroll>
              <div className="w-full h-full">
                <img
                src={`https://localhost:7242${main.imageUrl}`}
                  alt={main.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </ZoomInOnScroll>
             
        
          </div>

          {/* Content Column */}
          <div className="space-y-6">
            <SlideInFromRight>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {main.title}
              </h2>
            </SlideInFromRight>
            <div className="w-20 h-1 bg-blue-600"></div>
            <SlideInFromRight>
              <p className="text-lg text-gray-600 leading-relaxed font-semibold">
                {main.content}
              </p>
            </SlideInFromRight>
            <SlideInFromRight>

          
            {/* Sub list */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {main.title1 && main.content1 && (
                <div className="p-6 ">
                  <h3 className="text-xl  font-bold text-gray-900 mb-2">
                    {main.title1}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{main.content1}</p>
                </div>
              )}
              {main.title2 && main.content2 && (
                <div className="p-6 ">
                  <h3 className="text-xl  font-bold text-gray-900 mb-2">
                    {main.title2}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{main.content2}</p>
                </div>
              )}
               
            </div>
            </SlideInFromRight>

          <Link
              to={"/about/"}
              className="mt-8 inline-flex items-center justify-center bg-blue-600 text-white rounded-lg px-6 py-3 font-semibold hover:bg-blue-700 transition-colors"
            >
              Tìm hiểu thêm
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
