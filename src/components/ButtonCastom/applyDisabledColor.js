import { css } from 'styled-components';
import { colors } from '../../constants/Colors';



export const applyDisabledColor = ({ disabled }) => (
    disabled && (css`
      color: ${colors.beaver};
      background: ${colors.almond};
    `)
);
