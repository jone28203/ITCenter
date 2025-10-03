import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const AdminSidebar = () => {
  const location = useLocation();
  const [openCategories, setOpenCategories] = useState(false);
  const [openProjects, setOpenProjects] = useState(false);
  // các menu không phải categories
  const menus = [
    { path: "/admin/menu", label: "Menu" },
    { path: "/admin/banner", label: "Banner" },
    { path: "/admin/about", label: "About" },
    
    { path: "/admin/team", label: "Team" },
    { path: "/admin/jobs", label: "Jobs" },
    { path: "/admin/gallery", label: "Gallery" },
    { path: "/admin/news", label: "News" },
    { path: "/admin/feedbacks", label: "Feedbacks" },
    {path :"/admin/notice", label: "Notice" },
    {path :"/admin/help", label: "Help" },
    {path: "/admin/apply", label: "Apply" },
  ];

  // submenu của Categories
  const categoryMenus = [
    { path: "/admin/categories/categoryproject", label: "Category Project" },
    { path: "/admin/categories/categorynews", label: "Category News" },
    { path: "/admin/categories/categorynotice", label: "Category Notice" },
  ];
  const projectMenus = [
    { path: "/admin/projects/project", label: "Projects" },
    { path: "/admin/projects/projectimg", label: "ProjectsImage" },
  ];
  return (
    <aside className="w-64 h-screen bg-gray-900 text-white p-4 overflow-y-auto">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
      <nav>
        <ul className="space-y-2">
          {menus.map((menu) => (
            <li key={menu.path}>
              <Link
                to={menu.path}
                className={`block px-4 py-2 rounded ${
                  location.pathname === menu.path
                    ? "bg-blue-600"
                    : "hover:bg-gray-700"
                }`}
              >
                {menu.label}
              </Link>
            </li>
          ))}
          <li>
             <button
              onClick={() => setOpenProjects(!openProjects)}
              className={`flex items-center justify-between w-full px-4 py-2 rounded ${
                location.pathname.startsWith("/admin/projects")
                  ? "bg-blue-600"
                  : "hover:bg-gray-700"
              }`}
            >
              <span>ProjectCategory</span>
              {openProjects ? (
                <FaChevronUp className="ml-2" />
              ) : (
                <FaChevronDown className="ml-2" />
              )}
            </button>
            {openProjects && (
              <ul className="mt-1 space-y-1 pl-6">
                {projectMenus.map((cat) => (
                  <li key={cat.path}>
                    <Link
                      to={cat.path}
                      className={`block px-3 py-1 rounded text-sm ${
                        location.pathname === cat.path
                          ? "bg-blue-500"
                          : "hover:bg-gray-700"
                      }`}
                    >
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* Menu Categories */}
          <li>
            <button
              onClick={() => setOpenCategories(!openCategories)}
              className={`flex items-center justify-between w-full px-4 py-2 rounded ${
                location.pathname.startsWith("/admin/categories")
                  ? "bg-blue-600"
                  : "hover:bg-gray-700"
              }`}
            >
              <span>Categories</span>
              {openCategories ? (
                <FaChevronUp className="ml-2" />
              ) : (
                <FaChevronDown className="ml-2" />
              )}
            </button>

            {openCategories && (
              <ul className="mt-1 space-y-1 pl-6">
                {categoryMenus.map((cat) => (
                  <li key={cat.path}>
                    <Link
                      to={cat.path}
                      className={`block px-3 py-1 rounded text-sm ${
                        location.pathname === cat.path
                          ? "bg-blue-500"
                          : "hover:bg-gray-700"
                      }`}
                    >
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
