import axios from 'axios';
const token = localStorage.getItem("token");
const api = axios.create({
  baseURL: 'https://localhost:7242/api/', // Thay bằng URL backend của bạn
  headers: {
     'Content-Type': 'multipart/form-data',
      "Authorization": `Bearer ${token}`

   },
  
});
export const MenuApi = {
    getAllMenu: () => api.get('menus'),
    getMenuById: (id: number) => api.get(`menus/${id}`),
    createMenu: (data: FormData) => api.post('menus/', data,{
    headers: { 'Content-Type': 'application/json' }}),
        
    updateMenu: (id: number, data: FormData) => api.put(`menus/${id}`, data,{
    headers: { 'Content-Type': 'application/json' }}),
    deleteMenu: (id: number) => api.delete(`menus/${id}`),
};
export const BannerApi = {
    getAllBanners: () => api.get('banners'),
    getBannerById: (id: number) => api.get(`banners/${id}`),
    createBanner: (data: FormData) => api.post('banners/', data),
    updateBanner: (id: number, data: FormData) => api.put(`banners/${id}`, data),
    deleteBanner: (id: number) => api.delete(`banners/${id}`),
};
export const AboutApi = {
    getAllAbouts: () => api.get('abouts'),
    getAboutById: (id: number) => api.get(`abouts/${id}`),
    createAbout: (data: FormData) => api.post('abouts/', data),
    updateAbout: (id: number, data: FormData) => api.put(`abouts/${id}`, data),
    deleteAbout: (id: number) => api.delete(`abouts/${id}`),
};
export const CategoryApi = {
    getAllCategories: () => api.get('categorys'),
    getCategoryById: (id: number) => api.get(`categorys/${id}`),
    createCategory: (data: FormData) => api.post('categorys/', data,{
    headers: { 'Content-Type': 'application/json' }}),
    updateCategory: (id: number, data: FormData) => api.put(`categorys/${id}`, data,{
    headers: { 'Content-Type': 'application/json' }}),
    deleteCategory: (id: number) => api.delete(`categorys/${id}`),
};
export const FeedbackApi = {
    getAllFeedbacks: () => api.get('feedback'),
    getFeedbackById: (id: number) => api.get(`feedback/${id}`),
    createFeedback: (data: FormData) => api.post('feedback/', data),
    updateFeedback: (id: number, data: FormData) => api.put(`feedback/${id}`, data),
    deleteFeedback: (id: number) => api.delete(`feedback/${id}`),
};
export const GalleryApi = {
    getAllGalleries: () => api.get('gallery'),
    getGalleryById: (id: number) => api.get(`gallery/${id}`),
    createGallery: (data: FormData) => api.post('gallery/', data),
    updateGallery: (id: number, data: FormData) => api.put(`gallery/${id}`, data),
    deleteGallery: (id: number) => api.delete(`gallery/${id}`),
};

export const JobApi = {
    getAllJobs: () => api.get('job'),
    getJobById: (id: number) => api.get(`job/${id}`),
    createJob: (data: FormData) => api.post('job/', data),
    updateJob: (id: number, data: FormData) => api.put(`job/${id}`, data),
    deleteJob: (id: number) => api.delete(`job/${id}`),
};
export const NewsApi = {
    getAllNews: () => api.get('news'),
    getNewsById: (id: number) => api.get(`news/${id}`),
    createNews: (data: FormData) => api.post('news/', data),
    updateNews: (id: number, data: FormData) => api.put(`news/${id}`, data),
    deleteNews: (id: number) => api.delete(`news/${id}`),
};
export const TeamApi = {
    getAllTeams: () => api.get('team'),
    getTeamById: (id: number) => api.get(`team/${id}`),
    createTeam: (data: FormData) => api.post('team/', data),
    updateTeam: (id: number, data: FormData) => api.put(`team/${id}`, data),
    deleteTeam: (id: number) => api.delete(`team/${id}`),
};

export const ProjectApi = {
    getAllProjects: () => api.get('project'),
    getProjectById: (id: number) => api.get(`project/${id}`),
    createProject: (data: FormData) => api.post('project/', data),
    updateProject: (id: number, data: FormData) => api.put(`project/${id}`, data),
    deleteProject: (id: number) => api.delete(`project/${id}`),
};

export const CategoryNewsApi = {
    getAllCategoryNews: () => api.get('categorynews'),
    getCategoryNewsById: (id: number) => api.get(`categorynews/${id}`),
    createCategoryNews: (data: FormData) => api.post('categorynews/', data,{
    headers: { 'Content-Type': 'application/json' }}),
    updateCategoryNews: (id: number, data: FormData) => api.put(`categorynews/${id}`, data,{
    headers: { 'Content-Type': 'application/json' }}),
    deleteCategoryNews: (id: number) => api.delete(`categorynews/${id}`),
};

export const CategoryNoticeApi = {
    getAllCategoryNotice: () => api.get('categorynotice'),
    getCategoryNoticeById: (id: number) => api.get(`categorynotice/${id}`),
    createCategoryNotice: (data: FormData) => api.post('categorynotice/', data,{
    headers: { 'Content-Type': 'application/json' }}),
    updateCategoryNotice: (id: number, data: FormData) => api.put(`categorynotice/${id}`, data,{
    headers: { 'Content-Type': 'application/json' }}),
    deleteCategoryNotice: (id: number) => api.delete(`categorynotice/${id}`),
};
export const NoticeApi = {
    getAllNotices: () => api.get('notice'),
    getNoticeById: (id: number) => api.get(`notice/${id}`),
    createNotice: (data: FormData) => api.post('notice/', data),
    updateNotice: (id: number, data: FormData) => api.put(`notice/${id}`, data),
    deleteNotice: (id: number) => api.delete(`notice/${id}`),
};

export const HelpApi = {
    getAllHelps: () => api.get('help'),
    getHelpById: (id: number) => api.get(`help/${id}`),
    createHelp: (data: FormData) => api.post('help/',data,{
    headers: { 'Content-Type': 'application/json' }}),
    updateHelp: (id: number, data: FormData) => api.put(`help/${id}`, data,{
    headers: { 'Content-Type': 'application/json' }}),
    deleteHelp: (id: number) => api.delete(`help/${id}`),
};

export const ApplyApi = {
    getAllApplies: () => api.get('apply'),
    getApplyById: (id: number) => api.get(`apply/${id}`),
    createApply: (data: FormData) => api.post('apply/', data),
    updateApply: (id: number, data: FormData) => api.put(`apply/${id}`, data),
    deleteApply: (id: number) => api.delete(`apply/${id}`),
};

export const ProjectImgApi = {
    getAllProjectImgs: () => api.get('projectimage'),
    getProjectImgById: (id: number) => api.get(`projectimage/${id}`),
    createProjectImg: (data: FormData) => api.post('projectimage/', data),
    updateProjectImg: (id: number, data: FormData) => api.put(`projectimage/${id}`, data),
    deleteProjectImg: (id: number) => api.delete(`projectimage/${id}`),
};

export const authApi = {
    login :(data :FormData) => api.post('auth/login',data,{
    headers: { 'Content-Type': 'application/json' }}),
    register :(data :FormData) => api.post('auth/register',data,{
    headers: { 'Content-Type': 'application/json' }}),
   
  
  loginGoogle: (data: { token: string }) =>
    api.post('auth/google', data, {
      headers: { 'Content-Type': 'application/json' },
    }),

};