import styled from 'styled-components';
import { Button } from '../../components';
const px = (size) =>
  size < 0
    ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
    : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

export const StyledText = styled.p`
  text-align: center;
  font-size: ${px(20)};
  font-weight: 400;
`;

