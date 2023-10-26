import { Button } from '@components';
import styled from 'styled-components';
import { Icon } from '../../components/Icon';
import { Link } from 'react-router-dom';
const px = (size) =>
    size < 0
      ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
      : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

export const StyledContainer = styled.div`
  padding: ${px(10)} ${px(15)} ${px(33)} ${px(15)};
  height: 100vh;
`;

export const StyledText = styled.p`
  color: #0a84fe;
  font-size: ${px(15)};
  font-weight: 400;
`;

export const StyledObjectItem = styled.div`
  position: relative;
  font-size: ${px(20)};
  line-height: ${px(26)};
  height: ${px(60)};
  font-weight: 400;
  width: 100%;
  padding: ${px(17)} ${px(18)};
  border-radius: ${px(0)};
  border: ${px(1)} solid #dddddd;
  margin-bottom: ${px(10)};
`;

export const StyledIcon = styled(Icon)`
  position: absolute;
  top: ${px(-8)};
  left: ${px(-0.5)};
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

  border-radius: ${px(0)};
  padding: ${px(17)} ${px(12)} ${px(17)} ${px(13)};
  border: ${px(1)} solid #dddddd;
`;

export const StyledLink = styled(Link)`
  font-size: ${px(20)};
  font-weight: 400;
`;

export const StyledLinkBlack = styled(Link)`
  font-size: ${px(20)};
  font-weight: 400;
  color: #000000;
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
