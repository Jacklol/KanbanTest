import styled from 'styled-components';
import { Button, Input } from '@components';
import { Icon } from '../Icon';

const px = (size) =>
  size < 0
    ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
    : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

export const StyledIconWrap = styled.div`
  position: relative;
  margin: 0 auto;
`;

export const StyledIcon = styled(Icon)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
`;