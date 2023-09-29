import styled from 'styled-components';
import { Button, Input } from '@components';
import { ButtonCastom } from '../../components/ButtonCastom';
import { px } from '../../constants/Px';
import { Header } from './../../components/header';

export const StyledContainer = styled.div`
  padding: ${px(20)} ${px(15)} ${px(72)} ${px(15)};
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  height: 100%;
`;
export const StyledWrap = styled.div`
  padding: ${px(20)} ${px(15)} ${px(72)} ${px(15)};
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  height: 100%;
`;

export const StyledDot = styled.div`
  width: ${px(12.5)};
  height: ${px(12.5)};
  background: #00ff11;
  -moz-border-radius: ${px(12.5)};
  -webkit-border-radius: ${px(12.5)};
  border-radius: ${px(12.5)};
`;

export const StyledKeyBoard = styled.div`
  display: flex;
  flex-direction: column;
`;

export const StyledRow = styled.div`
  display: flex;
  flex-direction: row;
  
`;

export const StyledHeader = styled.p`
  font-weight: 300;
  color: #000000;
  font-size: ${px(32)};
  padding-bottom: ${px(32)};
  height: 100%;
  text-align: center;
`;

export const StyledTextBody = styled.p`
  color: #000000;
  font-size: ${px(20)};
`;

export const StyledButtonCastom = styled(ButtonCastom)`
  font-size: ${px(42)};
  height: ${px(55)};
  width: 100%;

  font-weight: 400;
`;
