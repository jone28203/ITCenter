import React from "react";
import {
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
 
} from "react-icons/fa";
import { SiZalo, SiTiktok } from "react-icons/si";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#0f1630] text-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Về chúng tôi */}
        <div>
          <h3 className="text-lg font-semibold mb-4 relative">
            Về chúng tôi
            <span className="block w-12 h-1 bg-yellow-400 mt-1"></span>
          </h3>
          <p className="text-sm">
            Hotline:{" "}
            <a href="tel:0398171171" className="hover:text-red-400">
              0398.171.171 – 0773.171.171
            </a>
          </p>
          <p className="text-sm">
            Email:{" "}
            <a
              href="mailto:tuyensinh@dhhp.edu.vn"
              className="hover:text-red-400"
            >
              tuyensinh@dhhp.edu.vn
            </a>
          </p>
          <p className="text-sm">
            Địa chỉ: Số 171 Phan Đăng Lưu, Kiến An, Hải Phòng
          </p>
          <div className="flex space-x-3 mt-4">
            <a
              href="https://www.facebook.com/"
              className="p-2 bg-blue-600 rounded hover:bg-blue-700 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.tiktok.com/"
              className="p-2 bg-pink-500 rounded hover:bg-pink-600 transition"
            >
              <SiTiktok />
            </a>
            <a
              href="#"
              className="p-2 bg-sky-500 rounded hover:bg-sky-600 transition"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://www.youtube.com/"
              className="p-2 bg-red-600 rounded hover:bg-red-700 transition"
            >
              <FaYoutube />
            </a>
            <a
              href="https://zalo.me/pc"
              className="p-2 bg-gray-700 rounded hover:bg-gray-800 transition"
            >
              <SiZalo />
            </a>
          </div>
        </div>

       

        {/* Liên kết nhanh */}
        <div>
          <h3 className="text-lg font-semibold mb-4 relative">
            Liên kết nhanh
            <span className="block w-12 h-1 bg-yellow-400 mt-1"></span>
          </h3>
          <ul className="space-y-2 text-sm">
          <Link to={"#news"}><li>Tin tức & Sự kiện</li></Link>
          <Link to={"#careers"}><li>Tuyển dụng</li></Link>
          <Link to={"#projects"}><li>Dự án</li></Link>
          <Link to={"#team"}><li>Đội ngũ</li></Link>
          <Link to={"#gallery"}><li>Thư viện</li></Link>
            
          </ul>
        </div>

        {/* Theo dõi chúng tôi */}
        <div>
          <h3 className="text-lg font-semibold mb-4 relative">
            Theo dõi chúng tôi
            <span className="block w-12 h-1 bg-yellow-400 mt-1"></span>
          </h3>
          <p className="text-sm mb-3">
            Nhận mọi tin tức và cập nhật mới nhất của chúng tôi bằng cách đăng ký theo dõi.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Địa chỉ Email"
              className="px-3 py-2 rounded-l-md text-gray-800 w-full text-sm focus:outline-none bg-white"
            />
            <button className="bg-red-600 px-4 rounded-r-md text-white hover:bg-red-700 text-sm">
              Đăng ký
            </button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-[#0c1126] py-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Trung tâm CITAD ♥
      </div>
    </footer>
  );
};

export default Footer;
