import { colors } from '../../constants/Colors';
import { TypesButton } from '../../types/TypesButton';

const hoverByType = {
  [TypesButton.FILL]: colors.eggWhite,
  [TypesButton.FILL_YELLOW]: colors.brown,
  [TypesButton.FILL_DARK]: colors.eggWhite,
  [TypesButton.OUTLINE]: colors.brown,
};

export const applyHoverColor = ({ typeButton, disabled }) =>
  !disabled
    ? `
          &:hover {
            color: ${hoverByType[typeButton]};
          }
        `
    : '';
