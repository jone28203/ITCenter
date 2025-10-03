import videoBackground from '../assets/images/videonen.mp4' // Điều chỉnh path cho đúng

export const Hero = () => {
  return (
    <section id="hero" className="relative w-full h-screen">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videoBackground} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="w-full max-w-[1440px] px-4 md:px-6 lg:px-8 mx-auto h-full flex items-center justify-center relative z-10">
        <div className="grid grid-cols-12 w-full">
          <div className="col-span-12 md:col-span-10 md:col-start-2 lg:col-span-8 lg:col-start-3 relative">
            {/* Decorative Lines */}
            <div className="absolute left-0 top-0 w-1 h-full bg-white/30 hidden md:block"></div>
            <div className="absolute right-0 top-0 w-1 h-full bg-white/30 hidden md:block"></div>
            
            <div className="px-4 md:px-8 lg:px-16 text-center">
              <h1 className="text-white text-2xl md:text-[32px] lg:text-[46px] font-extrabold leading-tight md:leading-[1.2] lg:leading-[55.8px] mb-6 md:mb-8 lg:mb-12">
                CHÀO MỪNG ĐẾN VỚI TRUNG TÂM CÔNG NGHỆ THÔNG TIN
              </h1>
              
              <p className="text-white text-base md:text-lg lg:text-xl font-medium tracking-[-0.4px] leading-relaxed mb-8 lg:mb-12 mx-auto max-w-[600px]">
                Nơi cung cấp các giải pháp công nghệ tiên tiến và sáng tạo.
              </p>

              <button className="inline-flex items-center justify-center bg-white rounded-[32px] px-6 md:px-8 py-3 md:py-4 hover:bg-gray-100 transition-colors">
                <span className="text-[#1a202c] text-sm md:text-base font-semibold tracking-[-0.32px]">
                  Khám phá dự án
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


