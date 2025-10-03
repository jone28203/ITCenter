import { useEffect, useState } from "react";
import { BannerApi } from "../../api/axios";
import type { Banner } from "../../models/Banner";
import { Link } from "react-router-dom";

const Hero: React.FC = () => {
  const [banner, setBanner] = useState<Banner | null>(null);

  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const res = await BannerApi.getAllBanners();
        // Giả sử lấy banner đầu tiên
        setBanner(res.data[0]);
      } catch (error) {
        console.error("Lỗi khi lấy banner:", error);
      }
    };
    fetchBanner();
  }, []);

  return (
    <section id="hero" className="relative w-full h-screen">
      {/* Background Video / Image */}
      {banner?.imageUrl ? (
        <img
          src={`https://localhost:7242${banner.imageUrl}`}
          alt={banner.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/src/assets/images/videonen.mp4" type="video/mp4" />
        </video>
      )}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="w-full max-w-[1440px] px-4 md:px-6 lg:px-8 mx-auto h-full flex items-center justify-center relative z-10">
        <div className="grid grid-cols-12 w-full">
          <div className="col-span-12 md:col-span-10 md:col-start-2 lg:col-span-8 lg:col-start-3 relative">
            <div className="px-4 md:px-8 lg:px-16 text-center">
              <h1 className="text-white text-2xl md:text-[32px] lg:text-[46px] font-extrabold leading-tight mb-6">
                {banner?.title || "CHÀO MỪNG ĐẾN VỚI TRUNG TÂM CÔNG NGHỆ THÔNG TIN"}
              </h1>

              <p className="text-white text-base md:text-lg lg:text-xl font-medium leading-relaxed mb-8 mx-auto max-w-[600px]">
                {banner?.subTitle || "Nơi cung cấp các giải pháp công nghệ tiên tiến và sáng tạo."}
              </p>

              <Link  
              to={"/project"}
              className="inline-flex items-center justify-center bg-white rounded-[32px] px-6 md:px-8 py-3 hover:bg-gray-600 transition-colors">
                <span className="text-[#1a202c] text-sm md:text-base font-semibold">
                  Khám phá dự án
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
