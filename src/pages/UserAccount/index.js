import React, { useEffect } from 'react';

import { Header, Menu } from '../../components';
import { StyledContainer } from './styled';
import { useLocation } from 'react-router-dom';

export const UserAccount = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div  className="global-container">
      <main>
        <StyledContainer>
          <Header isAuth={true} />
          <Menu />
        </StyledContainer>
      </main>
    </div>
  );
};
