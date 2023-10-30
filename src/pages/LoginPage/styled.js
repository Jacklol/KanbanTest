import styled from 'styled-components';
import { Button, Input } from '@components';

const px = (size) => `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

export const StyledContainer = styled.div`
  padding: ${px(19)} ${px(15)} ${px(72)} ${px(15)};
  min-height: 100vh;
  height: auto;

`;

export const StyledText = styled.p`
  color: #000000;
  font-size: ${px(32)};
  font-weight: 300;
`;

export const StyledInput = styled(Input)`
  border: ${px(1)} solid #dddddd;
  border-radius: ${px(0)};
  padding: ${px(17)} ${px(20)} ${px(17)} ${px(18)};
  margin: ${px(0)} ${px(0)} ${px(10)} ${px(0)};
  font-size: ${px(20)};
`;

export const StyledButton = styled(Button)`
  font-size: ${px(20)};
  width: 100%;
  border-radius: ${px(0)};
  border: ${px(1)} solid #dddddd;
  margin-bottom: ${px(80)};
  height: ${px(60)};
`;

export const StyledButtonEntrance = styled(Button)`
  font-size: ${px(20)};
  width: 100%;
  border-radius: ${px(0)};
  border: ${px(1)} solid #dddddd;
  margin-bottom: ${px(10)};
  height: ${px(60)};
`;

export const StyledButtonReg = styled(Button)`
  font-size: ${px(20)};
  background-color: #ffff !important;
  border-radius: ${px(0)};
  padding: ${px(17)} ${px(12)} ${px(17)} ${px(13)};
  border: ${px(1)} solid #000000;
  color: #000000;
  height: ${px(60)};
`;

export const StyledButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${px(19)};
/*   height: ${px(60)}, */
`;

export const StyledHeaderContainer = styled.div`
  display: flex;
  justify-content: center; 
  align-items: center;
  margin-top:  ${px(43)};
`;


export const StyledIconWrap = styled.div`
  display: flex;
  justify-content: end;
`;

export const StyledTextButton = styled.div`
  font-size: ${px(15)};
  font-weight: 400;
  color: #0a84fe;
  line-height: ${px(20)};
`;

export const StyledWrap = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const StyledTextLink = styled.div`
  font-size: ${px(15)};
  font-weight: 400;
  color: #ff0a0a;
  line-height: ${px(20)};
`;

export const StyledTimer = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const StyledTextTimer = styled.div`
  font-weight: 300;
  color: #000000;
  font-size: ${px(15)};
  line-height: ${px(20)};
`;