import React, { useState } from 'react';
import * as S from './styled';

const CustomAlert = ({
  title,
  body,
  onClickButtonSubmit,
  onClickButtonClose,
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
            </S.StyledContentWrap>
            <S.StyledButtonWrapper>
              <S.StyledButton onClick={onClickButtonClose}>
                {buttonLeftText}
              </S.StyledButton>
              <S.StyledButton onClick={onClickButtonSubmit}>
                {buttonRightText}
              </S.StyledButton>
            </S.StyledButtonWrapper>
          </S.StyledAlertContent>
        </S.StyledAlertOverlay>
      )}
    </>
  );
};

export default CustomAlert;
