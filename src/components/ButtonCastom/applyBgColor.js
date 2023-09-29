import { colors } from '../../constants/Colors';
import { TypesButton } from '../../types/TypesButton';

const colorBgByType = {
  [TypesButton.FILL]: colors.red,
  [TypesButton.FILL_YELLOW]: colors.yellow,
  [TypesButton.FILL_DARK]: colors.brown,
  [TypesButton.BLUE]: colors.blue,
  [TypesButton.WHITE]: colors.white,
  [TypesButton.NOCOLOR]: colors.white,
  [TypesButton.OUTLINE]: 'transparent',
};

export const applyBgColor = ({ typeButton }) =>
  `background: ${colorBgByType[typeButton]}`;
