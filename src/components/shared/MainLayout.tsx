import React, { type ReactNode } from "react";
import NoticeSidebar from "./NoticeSidebar";
import NewsSidebar from "./NewsSidebar";
import SocialSidebar from "./SocialSidebar";

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <section className="py-12 ">
      <div className="container mx-auto px-4 md:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">{children}</div>
          <div className="space-y-8 w-[400px]">
            <NoticeSidebar />
            <NewsSidebar />
            <SocialSidebar />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainLayout;
