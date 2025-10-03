import React from "react";

const SocialSidebar: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-bold text-blue-700 mb-4 uppercase border-b pb-2">
        Kết nối với chúng tôi
      </h3>
      
      <div className="relative flex justify-center">
        <iframe
          src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fcitad.vmu&tabs=timeline&width=300&height=500&small_header=false&adapt_container_width=false&hide_cover=false&show_facepile=true&appId"
          style={{
            border: 'none',
            overflow: 'hidden',
            width: '300px',
            height: '500px'
          }}
         
          allow="encrypted-media"
        ></iframe>
      </div>
    </div>
  );
};

export default SocialSidebar;
