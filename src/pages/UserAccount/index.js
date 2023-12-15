import React, { useContext } from 'react';
import { Header, Menu } from '../../components';
import { StateContext } from '../../components/state-provider';

export const UserAccount = () => {
  const { showSearch, setShowSearch } = useContext(StateContext);
  return (
    <div  className="global-container">
      <main>
        <div className='bg-[white] h-screen'>
          <Header setShowSearch={setShowSearch} showSearch={showSearch}/>
          <Menu />
        </div>
      </main>
    </div>
  );
};
