import React, { useState, useEffect, useRef } from "react";
import { GalleryApi } from "../../api/axios";
import "./gallery.css";
import type { Gallery } from "../../models/Gallery";

function useInView(threshold = 0.18) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [threshold]);
  return [ref, inView] as const;
}

function FadeInOnScroll({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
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

const GalleryUser: React.FC = () => {
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef<number | null>(null);

  // Gọi API lấy danh sách gallery
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await GalleryApi.getAllGalleries();
        setGalleries(res.data);
      } catch (error) {
        console.error("Lỗi khi load gallery:", error);
      }
    };
    fetchGallery();
  }, []);

  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % (galleries.length || 1));
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + (galleries.length || 1)) % (galleries.length || 1));

  // Auto slide
  useEffect(() => {
    if (galleries.length === 0) return;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(nextSlide, 3000);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [current, galleries]);

  // Lấy 4 ảnh nhỏ tiếp theo
  const getSmallImages = () => {
    if (galleries.length === 0) return [];
    const smalls = [];
    for (let i = 1; i <= 4; i++) {
      smalls.push(galleries[(current + i) % galleries.length]);
    }
    return smalls;
  };

  if (galleries.length === 0) {
    return (
      <section className="py-16 bg-gradient-to-b from-white to-blue-50">
        <div className="text-center text-gray-500">Đang tải dữ liệu...</div>
      </section>
    );
  }

  const smallImages = getSmallImages();

  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50" id="gallery">
      <div className="container mx-auto px-4">
        <FadeInOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8"> 
            Thư viện Hình ảnh
          </h2>
        </FadeInOnScroll>
        <FadeInOnScroll delay={120}>
          <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
            Cùng nhìn lại những khoảnh khắc, dự án và hoạt động nổi bật tại Trung tâm IT của chúng tôi.
          </p>
        </FadeInOnScroll>

        <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
          {/* Ảnh lớn */}
          <div className="relative w-full md:w-1/2 flex-shrink-0 transition-all duration-700">
            <img
                     src={`https://localhost:7242${galleries[current].imageUrl}`}                   
              alt={galleries[current].title}
              className="w-full h-full object-cover rounded-2xl shadow-xl transition-all duration-700"
              style={{ animation: "fadeIn 0.7s" }}
            />

            <button
              onClick={prevSlide}
              className="absolute top-1/2 left-2 -translate-y-1/2 bg-white bg-opacity-70 hover:bg-opacity-100 rounded-full p-2 shadow transition"
              aria-label="Previous"
            >
              <svg width="24" height="24" fill="none" stroke="currentColor">
                <path
                  d="M15 19l-7-7 7-7"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute top-1/2 right-2 -translate-y-1/2 bg-white bg-opacity-70 hover:bg-opacity-100 rounded-full p-2 shadow transition"
              aria-label="Next"
            >
              <svg width="24" height="24" fill="none" stroke="currentColor">
                <path
                  d="M9 5l7 7-7 7"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* 4 ảnh nhỏ */}
          <div className="grid grid-cols-2 grid-rows-2 gap-4 w-full md:w-1/2">
            {smallImages.map((img, idx) => (
              <div
                key={idx}
                className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                style={{ animation: "fadeIn 0.7s" }}
              >
                <img
                  src={`https://localhost:7242${img.imageUrl}`}
                  alt={img.title}
                  className="w-full h-50 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <h3 className="text-white text-lg font-semibold">{img.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GalleryUser;
