import React, { useEffect } from 'react';
import { Header, Menu } from '../../components';
import { useLocation } from 'react-router-dom';

export const UserAccount = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div  className="global-container">
      <main>
        <div className='bg-[white] h-screen'>
          <Header />
          <Menu />
        </div>
      </main>
    </div>
  );
};
