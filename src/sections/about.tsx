import aboutImage from '../assets/images/gioithieu.jpg';
import React from 'react';

 const About :React.FC = () => {


  function ZoomInOnScroll({ children }: { children: React.ReactNode }) {
    const ref = React.useRef<HTMLDivElement>(null);
    const [inView, setInView] = React.useState(false);

    React.useEffect(() => {
      const observer = new window.IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.3 }
      );
      if (ref.current) observer.observe(ref.current);
      return () => { if (ref.current) observer.unobserve(ref.current); };
    }, []);
    return (
      <div
        ref={ref}
        style={{
          transform: inView ? "scale(1)" : "scale(0.92)",
          opacity: inView ? 1 : 0,
          transition: "transform 5s cubic-bezier(0.23,1,0.32,1), opacity 1s"
        }}
        className="w-full h-full"
      >
        {children}
      </div>
    );
  }

  // SlideInFromRight: slides in child from right when in viewport
  function SlideInFromRight({ children }: { children: React.ReactNode }) {
    const ref = React.useRef<HTMLDivElement>(null);
    const [inView, setInView] = React.useState(false);

    React.useEffect(() => {
      const observer = new window.IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.2 }
      );
      if (ref.current) observer.observe(ref.current);
      return () => { if (ref.current) observer.unobserve(ref.current); };
    }, []);
    return (
      <div
        ref={ref}
        style={{
          transform: inView ? "translateX(0)" : "translateX(80px)",
          opacity: inView ? 1 : 0,
          transition: "transform 5s cubic-bezier(0.23,1,0.32,1), opacity 1s"
        }}
      >
        {children}
      </div>
    );
  }

return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image Column with zoom-in on scroll */}
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
                <ZoomInOnScroll>
                  <div className="w-full h-full">
                    <img
                      src={aboutImage}
                      alt="IT Center Overview"
                      className="w-full h-full object-cover transition-transform duration-1000 ease-in-out"
                      style={{ display: 'block', width: '100%', height: '100%' }}
                    />
                    {/* Optional overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                  </div>
                </ZoomInOnScroll>
              </div>

              {/* Content Column with slide-in from right on scroll */}
              <SlideInFromRight>
                <div className="space-y-6">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Về Chúng Tôi
                  </h2>
                  
                  <div className="w-20 h-1 bg-blue-600"></div>
                  
                  <p className="text-lg text-gray-600 leading-relaxed font-semibold">
                    IT Center là trung tâm công nghệ thông tin chuyên cung cấp các giải pháp 
                    công nghệ và dịch vụ IT chất lượng cao. Với đội ngũ chuyên gia giàu kinh nghiệm, 
                    chúng tôi cam kết mang đến những giải pháp sáng tạo và hiệu quả.
                  </p>

                  <div className="grid grid-cols-2 gap-6 mt-8">
                    <div className="space-y-2">
                      <h4 className="text-xl font-bold text-gray-900">Sứ mệnh</h4>
                      <p className="text-gray-600 font-semibold">Cung cấp giải pháp công nghệ tiên tiến, đào tạo nhân tài IT.</p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xl font-bold text-gray-900">Tầm nhìn</h4>
                      <p className="text-gray-600 font-semibold">Trở thành trung tâm IT hàng đầu khu vực.</p>
                    </div>
                  </div>

                  <button className="mt-8 inline-flex items-center justify-center bg-blue-600 text-white rounded-lg px-6 py-3 font-semibold hover:bg-blue-700 transition-colors">
                    Tìm hiểu thêm
                  </button>
                </div>
              </SlideInFromRight>
            </div>
      </div>
    </section>
  );
};

export default About;
