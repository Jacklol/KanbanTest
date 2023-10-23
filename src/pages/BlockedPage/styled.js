import styled from 'styled-components';
import { Button } from '@components';

const px = (size) => `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

export const StyledContainer = styled.div`
  padding: ${px(10)} ${px(20)} ${px(0)} ${px(20)};
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  height: auto;
`;

export const StyledWrapper = styled.div`
  padding: ${px(10)} 0 ${px(11.7)} 0;
  display: flex;
  justify-content: center;
`;
export const StyledArrowWrapper = styled.div`
  padding: ${px(15)} 0;
`;

export const StyledText = styled.p`
  color: #000000;
  font-size: ${px(32)};
  line-height: ${px(32)};
  margin-bottom: ${px(10)};
`;

export const StyledTextBody = styled.p`
  color: #000000;
  font-size: ${px(20)};
  line-height: ${px(26)};
`;


export const StyledButtonReg = styled(Button)`
  font-size: ${px(20)};
  border-radius: ${px(0)};
  padding: ${px(17)} ${px(12)} ${px(17)} ${px(13)};
  margin-top: ${px(20)};
  border: ${px(1)} solid #dddddd;
`;
