import styled from 'styled-components';
import { Button } from '../../components';
const px = (size) =>
  size < 0
    ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
    : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

export const StyledAlertOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 100;
`;

export const StyledAlertContent = styled.div`
  background-color: white;
height: ${px(184)};
  max-width: ${px(280)};
`;

export const StyledContentWrap = styled.div`
  background-color: white;
  // padding: ${px(16)} ${px(8)} ${px(18)} ${px(8)};
`;

export const StyledText = styled.p`
  text-align: center;
  font-size: ${px(20)};
  font-weight: 400;
`;

export const StyledTitle = styled.p`
  text-align: center;
  font-weight: 400;
  font-size: ${px(20)};
  line-height:${px(26)} ;
  padding: ${px(42)} ${px(31)} ${px(42)} ${px(32)};
`;

export const StyledButtonWrapper = styled.div`
  display: flex;
`;

export const StyledButton = styled(Button)`
  font-size: ${px(20)};
  width: 100%;
  border-radius: ${px(0)};
  border: ${px(1)} solid #dddddd;
  color: #000000;
  background-color: #ffff !important;
`;
