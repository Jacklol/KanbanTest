import styled from 'styled-components';
import { Link } from 'react-router-dom';
const px = (size) =>
  size < 0
    ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
    : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

export const StyledContainer = styled.div`
  background: white;
  min-height: 100vh;
  height: auto;
  display: flex;
  gap: ${px(36)};
  flex-direction: column;
  padding: ${px(79)} ${px(8)} ${px(20)} ${px(15)};
`;

export const StyledTitle = styled.h1`
  font-weight: 300;
  margin-bottom: ${px(22)};
`;

export const StyledTextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${px(22)};
`;

export const StyledSubtitle = styled.p`
  font-size: ${px(20)};
  line-height: ${px(26)};
  opacity: 0.5;
  font-weight: normal;
`;

export const StyledText = styled.p`
  font-size: ${px(15)};
  line-height: ${px(20)};
  font-weight: normal;
`;

export const StyledUpperText = styled.p`
  font-size: ${px(20)};
  line-height: ${px(26)};
  width:${px(237)};
  font-weight: normal;
`;

export const StyledLink = styled(Link)`
  color: #0a84fe;
  font-size: ${px(15)};
  line-height: ${px(20)};
  font-weight: normal;
`;
