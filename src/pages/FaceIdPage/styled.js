import styled from 'styled-components';
import { ButtonCastom } from '../../components/ButtonCastom';
import { px } from '../../constants/Px';

export const StyledWrap = styled.div`
  padding: ${px(20)} ${px(25)} ${px(0)} ${px(25)};
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  min-height: 100vh;
  height: auto;
`;

export const StyledButtonWords = styled.div`
  display: flex;
  flex-direction: column;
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
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(4, 1fr);
  justify-items: center;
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
  font-size: ${px(42)};
  line-height: ${px(32)};
  text-align: center;
`;

export const StyledText = styled.p`
  color: #000000;
  opacity: 0.3;
  font-size: ${px(20)};
  line-height: ${px(22)};
`;

export const StyledButtonCastom = styled(ButtonCastom)`
  font-size: ${px(42)};
  line-height: ${px(55)};
  width: 75%;
  font-weight: 400;
  display: flex;
  flex-direction: row;
  justify-content: ${(props) => props.position || 'center'};
  margin-right: ${(props) => `${px(props.id)}` || 0};
  padding: 0;
`;
