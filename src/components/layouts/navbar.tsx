import React, { useEffect, useState, type ReactElement } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  AiOutlineHome,
  AiOutlineInfoCircle,
  AiOutlineLogin,
  AiOutlineLogout,
  AiOutlineProject,
  AiOutlineTeam,
} from "react-icons/ai";
import { MdOutlineFeedback, MdOutlineHelp } from "react-icons/md";
import { BiNews } from "react-icons/bi";
import { BsBriefcase } from "react-icons/bs";
import logo from "../../assets/images/logo.jpg";
import type { Menu } from "../../models/Menu";
import { MenuApi } from "../../api/axios";
import HelpForm from "../../pages/home/HelpForm";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [menuItems, setMenuItems] = useState<Menu[]>([]);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // kiểm tra token trong localStorage mỗi khi mount
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if(role==="Admin"){
      setIsLoggedIn(false);
    }else{
      setIsLoggedIn(!!token);
    }
    
  }, []);
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await MenuApi.getAllMenu();
        const sortedMenu = response.data.sort(
          (a: Menu, b: Menu) => a.order - b.order
        );
        setMenuItems(sortedMenu);
      } catch (error) {
        console.error("Error fetching menu:", error);
      }
    };
    fetchMenu();
  }, []);

  const location = useLocation();
  const navigate = useNavigate();

  const handleScrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    sectionId: string
  ) => {
    e.preventDefault();
    setIsOpen(false);

    if (sectionId === "support") {
      setIsHelpOpen(true);
      return;
    }
    if (sectionId === "login") {
      navigate("/signin");
      return;
    }

    // Nếu đang ở trang Home
    if (location.pathname === "/") {
      const section = document.getElementById(sectionId.toLowerCase());
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Nếu ở trang khác -> điều hướng về Home kèm hash
      navigate(`/#${sectionId.toLowerCase()}`);
    }
  };
  const getIcon = (title: string): ReactElement | null => {
    const icons: { [key: string]: ReactElement } = {
      "trang chủ": <AiOutlineHome className="text-xl" />,
      "giới thiệu": <AiOutlineInfoCircle className="text-xl" />,
      "dự án": <AiOutlineProject className="text-xl" />,
      "phản hồi": <MdOutlineFeedback className="text-xl" />,
      "đội ngũ": <AiOutlineTeam className="text-xl" />,
      "tin tức": <BiNews className="text-xl" />,
      "tuyển dụng": <BsBriefcase className="text-xl" />,
      "trợ giúp": <MdOutlineHelp className="text-xl" />,
      "đăng nhập": <AiOutlineLogin className="text-xl" />,
     
    };
    return icons[title.toLowerCase()] || null;
  };

  const getEnglishTitle = (title: string) => {
    const translations: { [key: string]: string } = {
      "trang chủ": "hero",
      "giới thiệu": "about",
      "dự án": "projects",
      "phản hồi": "feedback",
      "đội ngũ": "team",
      "tin tức": "news",
      "tuyển dụng": "careers",
      "trợ giúp": "support",
      "đăng nhập": "login",
    };
    return translations[title.toLowerCase()] || title.toLowerCase();
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setIsLoggedIn(false);
    navigate("/"); // điều hướng về trang chủ
  };

  return (
    <>
      <nav className="bg-white shadow-lg fixed top-0 left-0 right-0 w-full z-50">
        <div className="container mx-auto px-3 sm:px-6 lg:px-8">
          <div className="relative flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div className="flex-1 flex items-center sm:items-stretch sm:justify-start">
              <Link
                to="/#hero"
                className="flex items-center gap-2"
                onClick={(e) => handleScrollToSection(e, "hero")}
              >
                <img
                  src={logo}
                  alt="IT Center Logo"
                  className="h-8 w-auto sm:h-10"
                />
                <span className="hidden sm:inline-block text-sm sm:text-base font-bold text-blue-700 drop-shadow-sm tracking-tight max-w-[200px] lg:max-w-none">
                  Trung tâm công nghệ thông tin
                  <br />
                  <span className="text-pink-600">&</span> chuyển đổi số
                </span>
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-4 flex-shrink-0">
              {menuItems.map((item) => {
                // nếu item là đăng nhập và đã đăng nhập thì hiển thị Đăng xuất
                if (item.title.toLowerCase() === "đăng nhập") {
                  return isLoggedIn ? (
                    <button
                      key={item.id}
                      onClick={handleLogout}
                      className="text-gray-800 hover:text-blue-700 px-2 py-2 text-sm lg:text-base font-semibold flex items-center gap-1 lg:gap-2 transition-colors duration-200"
                    >
                      <AiOutlineLogout className="text-xl" /> Đăng xuất
                    </button>
                  ) : (
                    <Link
                      key={item.id}
                      to="/signin"
                      onClick={(e) => handleScrollToSection(e, "login")}
                      className="text-gray-800 hover:text-blue-700 px-2 py-2 text-sm lg:text-base font-semibold flex items-center gap-1 lg:gap-2 transition-colors duration-200"
                    >
                      <AiOutlineLogin className="text-xl" /> Đăng nhập
                    </Link>
                  );
                }
                return (
                  <Link
                    key={item.id}
                    to={`/#${getEnglishTitle(item.title)}`}
                    onClick={(e) =>
                      handleScrollToSection(e, getEnglishTitle(item.title))
                    }
                    className="text-gray-800 hover:text-blue-700 px-2 py-2 text-sm lg:text-base font-semibold flex items-center gap-1 lg:gap-2 transition-colors duration-200"
                  >
                    {getIcon(item.title)} {item.title}
                  </Link>
                );
              })}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-800 hover:text-blue-700 focus:outline-none transition-colors duration-200"
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-200">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {menuItems.map((item) => (
                  <Link
                    key={item.id}
                    to={`/#${getEnglishTitle(item.title)}`}
                    onClick={(e) =>
                      handleScrollToSection(e, getEnglishTitle(item.title))
                    }
                    className="block text-gray-800 hover:text-blue-700 px-3 py-2 rounded-md text-base font-medium flex items-center gap-2"
                  >
                    {getIcon(item.title)} {item.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Help Form Modal */}
      <HelpForm isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </>
  );
};

export default Navbar;
