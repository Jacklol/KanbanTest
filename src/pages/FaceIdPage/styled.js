import styled from 'styled-components';
import { ButtonCastom } from '../../components/ButtonCastom';
import { px } from '../../constants/Px';

export const StyledWrap = styled.div`
  padding: ${px(20)} ${px(15)} ${px(72)} ${px(15)};
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  height: 100vh;
`;


export const StyledIconWrap = styled.div`
  padding: ${px(20)} ${px(15)} ;
  background-color: #ffffff;

`;

export const StyledDot = styled.div`
  width: ${px(12.5)};
  height: ${px(12.5)};
  background: ${props => props.color || '#00ff11'};
  -moz-border-radius: ${px(12.5)};
  -webkit-border-radius: ${px(12.5)};
  border-radius: ${px(12.5)};
`;

export const StyledKeyBoard = styled.div`
 /*  display: flex;
  flex-direction: column;
    justify-content: space-between; */
      display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(4, 1fr);
  gap: 10px;
`;

export const StyledRow = styled.div`
/*   display: flex;
  flex-direction: row; 
  justify-content: space-between; */
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(4, 1fr);
  gap: 10px;
`;

export const StyledRowDot = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: ${px(19.2)};
  padding-top:  ${px(16)};
  padding-bottom:  ${px(23.5)};
`;

export const StyledHeader = styled.p`
  font-weight: 300;
  color: #000000;
  font-size: ${px(32)};
  text-align: center;
`;

export const StyledTextBody = styled.p`
  color: #000000;
  font-size: ${px(20)};
  line-height: ${px(43)};
`;

export const StyledButtonCastom = styled(ButtonCastom)`
  font-size: ${px(42)};
  height: ${px(55)};
  width: 100%;
  font-weight: 400;
`;
