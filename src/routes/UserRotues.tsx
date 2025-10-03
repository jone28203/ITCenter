import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from '../components/layouts/navbar';
import Footer from '../components/layouts/footer';
import {Home } from '../pages/home';
import AboutDetail from '../pages/details/AboutDetail';
import NewsDetail from '../pages/details/NewsDetail';
import NewsList from '../pages/Lists/NewsList';
import MainLayout from '../components/shared/MainLayout';
import NoticeDetail from '../pages/details/NoticeDetail';
import ProjectList from '../pages/Lists/ProjectList';
import ProjectDetail from '../pages/details/ProjectDetail';

const UserRoutes: React.FC = () => {
    return (
      <div className="  relative min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={
            <main className=" relative">
              <Home />
            </main>
          } />
          
          <Route path="/about" element={
            <main className="mt-20 pt-6 pb-12 px-4 md:px-8 lg:px-16">
              <MainLayout>
                <AboutDetail />
              </MainLayout>
            </main>
          } />

          <Route path="/news" element={
            <main className="mt-20 pt-6 pb-12 px-4 md:px-8 lg:px-16">
              <MainLayout>
                <NewsList />
              </MainLayout>
            </main>
          } />
          <Route path="/project" element={
            <main className="mt-20 pt-6 pb-12 px-4 md:px-8 lg:px-16">
              <MainLayout>
                <ProjectList />
              </MainLayout>
            </main>
          } />

          <Route path="/news/:id" element={
            <main className="mt-20 pt-6 pb-12 px-4 md:px-8 lg:px-16">
              <MainLayout>
                <NewsDetail />
              </MainLayout>
            </main>
          } />
          <Route path="/notice/:id" element={
            <main className="mt-20 pt-6 pb-12 px-4 md:px-8 lg:px-16">
              <MainLayout>
                <NoticeDetail />
              </MainLayout>
            </main>
          } />
           <Route path="/project/:id" element={
            <main className="mt-20 pt-6 pb-12 px-4 md:px-8 lg:px-16">
              <MainLayout>
                <ProjectDetail />
              </MainLayout>
            </main>
          } />
        </Routes>
        <Footer />
      </div>
    );
};

export default UserRoutes;
