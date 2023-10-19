import React from 'react';

import { Header, Menu } from '../../components';
import { StyledContainer } from './styled';

export const UserAccount = () => {
  return (
    <>
      <main>
        <StyledContainer>
          <Header isAuth={true} />
          <Menu />
        </StyledContainer>
      </main>
    </>
  );
};
