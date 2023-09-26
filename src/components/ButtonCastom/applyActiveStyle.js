import { css } from 'styled-components';
import { TypesButton } from '../../types/TypesButton';
import { colors } from '../../constants/Colors';

const colorActiveType = {
  [TypesButton.BLUE]: colors.white,
  [TypesButton.WHITE]: colors.black,
  [TypesButton.FILL]: colors.eggWhite,
  [TypesButton.FILL_YELLOW]: colors.brown,
  [TypesButton.FILL_DARK]: colors.eggWhite,

  [TypesButton.OUTLINE]: colors.eggWhite,
};

const backgroundActiveType = {
  [TypesButton.BLUE]: colors.gray,
  [TypesButton.WHITE]: colors.white,
  [TypesButton.FILL]: colors.brown,
  [TypesButton.FILL_YELLOW]: colors.yellowDark,
  [TypesButton.FILL_DARK]: colors.beaver,

  [TypesButton.OUTLINE]: colors.brown,
};

export const applyActiveStyle = ({ typeButton, disabled }) =>
  !disabled
    ? css`
        &:active {
          color: ${colorActiveType[typeButton]};
          background-color: ${backgroundActiveType[typeButton]};
          border-color: ${backgroundActiveType[typeButton]};

          svg {
            stroke: ${colorActiveType[typeButton]};
            fill: ${colorActiveType[typeButton]};
          }
        }
      `
    : '';
