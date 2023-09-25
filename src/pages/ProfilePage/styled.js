import styled from 'styled-components';
import { Button, Input } from '@components';

const px = (size) => `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

export const StyledContainer = styled.div`
  padding: ${px(10)} ${px(15)} ${px(33)} ${px(15)};
`;

export const StyledText = styled.p`
  color: #0A84FE;
  font-size: ${px(15)};
`;

export const StyledObjectItem = styled.div`
  font-size: ${px(20)};
  width: 100%;
  padding: ${px(17)} ${px(18)};
  border-radius: ${px(0)};
  border: ${px(1)} solid #dddddd;
  margin-bottom: ${px(10)};
`;

export const StyledButton = styled(Button)`
  font-size: ${px(20)};
  width: 100%;
  border-radius: ${px(0)};

`;

export const StyledButtonReg = styled(Button)`
  font-size: ${px(20)};
  background-color: #ffff !important;
  width: 100%;
  color: #000000;
  border-radius: ${px(0)};
  padding: ${px(17)} ${px(12)} ${px(17)} ${px(13)};
  border: ${px(1)} solid #dddddd;
`;

export const StyledButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${px(10)};
  margin-bottom: ${px(20)};
`;

export const StyledHeaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;
