import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-black border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto py-8 px-8 flex flex-col sm:flex-row items-center justify-center gap-6">
        <p className="text-gray-500 text-sm">© {new Date().getFullYear()} YASTUDIO. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;