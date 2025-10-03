import React, { useState, useEffect, useRef } from "react";

const images = [
  {
    src: "/src/assets/images/thuvien1.jpg",
    alt: "Dự án 1",
    title: "Dự án Web App",
  },
  {
    src: "/src/assets/images/thuvien2.jpg",
    alt: "Dự án 2",
    title: "Ứng dụng Di động",
  },
  {
    src: "/src/assets/images/thuvien3.jpg",
    alt: "Dự án 3",
    title: "Hệ thống Quản lý",
  },
  {
    src: "/src/assets/images/fullstack.jpg",
    alt: "Fullstack",
    title: "Khóa học Fullstack",
  },
  {
    src: "/src/assets/images/tintuc1.jpg",
    alt: "Tin tức 1",
    title: "Sự kiện nổi bật",
  },
];

const Gallery: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef<number | null>(null);

  // Lấy 4 ảnh nhỏ tiếp theo, lặp lại nếu hết mảng
  const getSmallImages = () => {
    const smalls = [];
    for (let i = 1; i <= 4; i++) {
      smalls.push(images[(current + i) % images.length]);
    }
    return smalls;
  };

  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + images.length) % images.length);

  // Tự động chuyển slide
  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(nextSlide, 3000);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [current]);

  const smallImages = getSmallImages();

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
    <section className="py-16 bg-gradient-to-b from-white to-blue-50" id="gallery">
      <div className="container mx-auto px-4">
              <FadeInOnScroll>
                <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-700 mb-8">
                  Thư viện Hình ảnh
                </h2>
              </FadeInOnScroll>
              <FadeInOnScroll delay={120}>
                <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
                  Cùng nhìn lại những khoảnh khắc, dự án và hoạt động nổi bật tại Trung tâm IT của chúng tôi.
                </p>
              </FadeInOnScroll>
        
         
      
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
          {/* Ảnh lớn bên trái */}
          <div className="relative w-full md:w-1/2 h-100 flex-shrink-0 transition-all duration-700">
            <img
              src={images[current].src}
              alt={images[current].alt}
              className="w-full h-full object-cover rounded-2xl shadow-xl transition-all duration-700"
              style={{ animation: "fadeIn 0.7s" }}
            />
         
            <button
              onClick={prevSlide}
              className="absolute top-1/2 left-2 -translate-y-1/2 bg-white bg-opacity-70 hover:bg-opacity-100 rounded-full p-2 shadow transition"
              aria-label="Previous"
            >
              <svg width="24" height="24" fill="none" stroke="currentColor"><path d="M15 19l-7-7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute top-1/2 right-2 -translate-y-1/2 bg-white bg-opacity-70 hover:bg-opacity-100 rounded-full p-2 shadow transition"
              aria-label="Next"
            >
              <svg width="24" height="24" fill="none" stroke="currentColor"><path d="M9 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
          {/* 4 ảnh nhỏ bên phải */}
          <div className="grid grid-cols-2 grid-rows-2 gap-4 w-full md:w-1/2">
            {smallImages.map((img, idx) => (
              <div
                key={idx}
                className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                style={{ animation: "fadeIn 0.7s" }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-50 object-cover group-hover:scale-105 transition-transform duration-300"
                />
          
                <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-2 w-full">
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
  
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.98);}
            to { opacity: 1; transform: scale(1);}
          }
        `}
      </style>
    </section>
  );
};

export default Gallery;