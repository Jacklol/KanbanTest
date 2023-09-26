import { colors } from "../../constants/Colors";
import { TypesButton } from "../../types/TypesButton";


const hoverBgByType = {
    [TypesButton.FILL]: colors.redDark,
    [TypesButton.FILL_YELLOW]: colors.yellowBrown,
    [TypesButton.FILL_DARK]: colors.coffee,
    [TypesButton.OUTLINE]: colors.almond_50,
};

export const applyHoverBgColor = ({ typeButton, disabled }) => (
    !disabled
        ? `
          &:hover {
            background: ${hoverBgByType[typeButton]};
            border-color: ${hoverBgByType[typeButton]};
          }
        `
        : '');
