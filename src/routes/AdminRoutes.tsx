import { Routes, Route } from "react-router-dom";
import AdminLayout from "../components/admin/AdminLayout";
import { MenuAdmin,BannerAdmin,AboutAdmin,CategoryAdmin, ProjectAdmin,TeamAdmin,JobAdmin ,GalleryAdmin,NewsAdmin,FeedbackAdmin} from "../admin" // Import các page
import CategoryNewsAdmin from "../admin/CategoryNews";
import CategoryNoticeAdmin from "../admin/CategoryNotice";
import NoticeAdmin from "../admin/Notice";
import HelpAdmin from "../admin/Help";
import ApplyAdmin from "../admin/Apply";
import ProjectimgAdmin from "../admin/ProjectImage";


// Import các page


const AdminRoutes = () => {
  return (
    <Routes>
      
      <Route

        path="/*"
        element={
          <AdminLayout>
            <Routes>
              <Route path="menu" element={<MenuAdmin />} />
              <Route path="banner" element={<BannerAdmin/>} />
              <Route path="about" element={<AboutAdmin/>} />
              <Route path="categories/*" element={
                <Routes>
                      <Route path="categoryproject" element={<CategoryAdmin/>} />
                      <Route path="categorynews" element={<CategoryNewsAdmin/>} />
                      <Route path="categorynotice" element={<CategoryNoticeAdmin/>} />
                </Routes>
              } />
              <Route path="projects/*" element={
                <Routes>
                      <Route path="project" element={<ProjectAdmin/>} />
                      <Route path="projectimg" element={<ProjectimgAdmin/>} />
                </Routes>
              } 
              />
              <Route path="team" element={<TeamAdmin/>} />
              <Route path="jobs" element={<JobAdmin/>} />
              <Route path="gallery" element={<GalleryAdmin/>} />
              <Route path="news" element={<NewsAdmin/>} />
               <Route path="feedbacks" element={<FeedbackAdmin/>} />
                <Route path="notice" element={<NoticeAdmin/>} />
                <Route path="help" element={<HelpAdmin/>} />
                <Route path="apply" element={<ApplyAdmin/>} />
            </Routes>
          </AdminLayout>
        }
      />
    </Routes>
  );
};

export default AdminRoutes;
