import styled from 'styled-components';
import { Button, Input } from '@components';

const px = (size) => `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

export const StyledContainer = styled.div`
  padding: ${px(20)} ${px(15)} ${px(72)} ${px(15)};
  display: flex;
  flex-direction: column;
`;

export const StyledWrapper = styled.div`
  padding: ${px(20)} ${px(0)} ${px(12)} ${px(15)};
  display: flex;
  flex: 1;
   justify-content: center;
`;

export const StyledText = styled.p`
  color: #000000;
  font-size: ${px(32)};
  margin-bottom: ${px(10)};
`;

export const StyledTextBody = styled.p`
  color: #000000;
  font-size: ${px(20)};
`;

export const StyledButton = styled(Button)`
  font-size: ${px(20)};
  width: 100%;
  border-radius: ${px(0)};
  border: ${px(1)} solid #dddddd;
  margin-bottom: ${px(80)};
`;

export const StyledButtonReg = styled(Button)`
  font-size: ${px(20)};
  border-radius: ${px(0)};
  padding: ${px(17)} ${px(12)} ${px(17)} ${px(13)};
  margin-top: ${px(24)};
  border: ${px(1)} solid #dddddd;

`;

export const StyledButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const StyledHeaderContainer = styled.div`
  display: flex;
  justify-content: center;
 
  align-items: center;
`;

