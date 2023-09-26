import React, { useState } from 'react';
import * as S from './styled';
import { ButtonCastom } from '../ButtonCastom';
import { SizesButton } from '../../constants/SizeButton';
import { TypesButton } from '../../types/TypesButton';



const CustomAlert = ({
  title,
  body,
  onClickButtonSubmit,
  onClickButtonClose,
  buttonLeftText,
  buttonRightText,
}) => {
  const [showAlert, setShowAlert] = useState(true);

  return (
    <>
      {showAlert && (
        <S.StyledAlertOverlay>
          <S.StyledAlertContent>
            <S.StyledContentWrap>
              <S.StyledTitle>{title}</S.StyledTitle>
              <S.StyledText>{body}</S.StyledText>
 
              <ButtonCastom  size={SizesButton.L} typeButton={TypesButton.WHITE}>Test</ButtonCastom>
            </S.StyledContentWrap>
            <S.StyledButtonWrapper>
          {/*     <S.StyledButton onClick={onClickButtonClose}>
                {buttonLeftText}
              </S.StyledButton>
              <S.StyledButton onClick={onClickButtonSubmit}>
                {buttonRightText}
              </S.StyledButton> */}
          
            </S.StyledButtonWrapper>
          </S.StyledAlertContent>
        </S.StyledAlertOverlay>
      )}
    </>
  );
};

export default CustomAlert;
