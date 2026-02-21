import React from 'react';
import Sidebar from './_component/Sidebar';
import Header from './_component/Header';

function DashboardLayout({ children }) {
  return (
    <div>

      <div className="md:w-64 hidden md:block">
        <Sidebar />
      </div>

      <div className="md:ml-64 p-10">
        <Header />
        
        <div className='p-10'>
          {children}
        </div>
      </div>

    </div>
  );
}

export default DashboardLayout;
