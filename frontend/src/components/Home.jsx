import React from 'react';
import Sidebar from './Sidebar';
import Promt from './Promt';

function Home() {
  return (
    <div className="flex flex-col h-screen bg-[#1e1e1e] text-white">

      {/* Main content area */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-64 bg-[#232327]">
          <Sidebar />
        </div>

        {/* Promt section */}
        <div className="flex-1 flex flex-col w-full">
          <div className="flex-1 flex items-center justify-center px-6">
            <Promt />
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
     <footer className="bg-[#151515] text-gray-400 text-sm text-center py-3">
  © 2025 Mayank'sThink | Your journey begins here.
</footer>

    </div>
  );
}

export default Home;
