import styled from 'styled-components';
import { ButtonCastom } from '../../components/ButtonCastom';
import { px } from '../../constants/Px';

export const StyledWrap = styled.div`
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  min-height: 100vh;
  height: auto;
`;

export const StyledButtonWords = styled.div`
  display: flex;
  flex-direction: column;
  height:${px(70)};
  width:${px(56)};
  
  
`;

export const StyledIconWrap = styled.div`
  padding: ${px(20)} ${px(15)};
  background: #ffffff;
`;

export const StyledDot = styled.div`
  width: ${px(12.5)};
  height: ${px(12.5)};
  background: ${(props) => props.color };
  border: ${(props) => props.border };
  opacity:  ${(props) => props.opacity };
  -moz-border-radius: ${px(12.5)};
  -webkit-border-radius: ${px(12.5)};
  border-radius: ${px(12.5)};
`;



export const StyledKeyBoard = styled.div`
  display: grid;
  grid-template-columns: ${px(24)} ${px(24)} ${px(24)};
  grid-template-rows: repeat(3, ${px(55)});
  justify-items: center;
  padding: 0 ${px(58)} 0 ${px(61)};
  row-gap: ${px(9)};
  column-gap: ${px(64)};
  
`;

export const StyledRowDot = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: ${px(19.2)};
  padding-top: ${px(16)};
  padding-bottom: ${px(23.5)};
`;

export const StyledHeader = styled.p`
  font-weight: 300;
  color: #000000;
  font-size: ${px(32)};
  line-height: ${px(43)};
  text-align: center;
  padding-top: ${px(20)};
  
`;

export const StyledText = styled.p`
  color: #000000;
  opacity: 0.3;
  font-size: ${px(20)};
  line-height: ${px(22)};
  text-align: center;
  
`;

export const StyledButtonCastom = styled(ButtonCastom)`
  font-size: ${px(42)};
  line-height: ${px(55)};
  font-weight: 400;
   display: flex;
   flex-direction: row;
  justify-content: stretch;
  padding: 0;
  
  
`;
