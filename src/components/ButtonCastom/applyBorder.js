import { TypesButton } from '../../types/TypesButton';
import { colors } from '../../constants/Colors';

const borderType = {
  [TypesButton.FILL]: `1px solid ${colors.red}`,
  [TypesButton.FILL_YELLOW]: `1px solid ${colors.yellow}`,
  [TypesButton.FILL_DARK]: `1px solid ${colors.brown}`,
  [TypesButton.OUTLINE]: `1px solid ${colors.gray}`,
  [TypesButton.BLUE]: `1px solid ${colors.blue}`,
  [TypesButton.NOCOLOR]: `none`,
};

export const applyBorder = ({ typeButton, disabled }) =>
  !disabled
    ? `border: ${borderType[typeButton]}`
    : `border: 1px solid ${colors.almond}`;
