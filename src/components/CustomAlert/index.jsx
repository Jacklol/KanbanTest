import React, { useState } from 'react';
import * as S from './styled';
import { ButtonCastom } from '../ButtonCastom';
import { SizesButton } from '../../constants/SizeButton';
import { TypesButton } from '../../types/TypesButton';

const CustomAlert = ({
  title,
  onClickButtonSubmit,
  onClickButtonClose,
  buttonLeftText,
  buttonRightText,
}) => {


  return (
    <>

      <S.StyledAlertOverlay onClick={onClickButtonClose}>
        <S.StyledAlertContent onClick={(e) => e.stopPropagation()}>
          <S.StyledTitle>{title}</S.StyledTitle>

          <S.StyledButtonWrapper>
            <S.StyledButton onClick={onClickButtonClose}>{buttonLeftText}</S.StyledButton>
            <S.StyledButton onClick={onClickButtonSubmit}>{buttonRightText}</S.StyledButton>
          </S.StyledButtonWrapper>
        </S.StyledAlertContent>
      </S.StyledAlertOverlay>
    </>
  );
};

export default CustomAlert;
