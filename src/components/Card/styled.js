import styled from 'styled-components';
import { Icon } from '../Icon';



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