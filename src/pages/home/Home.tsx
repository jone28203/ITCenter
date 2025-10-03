import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { About, Careers, Feedback, GalleryUser, Hero, NewsUser, Projects, Statistics, TeamUser } from '../home';

const Home: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
  if (location.hash) {
    const sectionId = location.hash.replace("#", "");
    setTimeout(() => {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }, 100); // chờ 100ms để section render
  }
}, [location]);

  return (
    <div>
         <Hero />
              <About />
              <Statistics />
              <Projects />
              <TeamUser />
              <Careers />
              <GalleryUser />
              <NewsUser />
              <Feedback />
    </div>
  );
};

export default Home;
