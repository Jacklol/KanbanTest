import { colors } from "../../constants/Colors";
import { TypesButton } from "../../types/TypesButton";


const colorByType= {
    [TypesButton.BLUE]: colors.white,
    [TypesButton.WHITE]: colors.black,
    [TypesButton.FILL]: colors.eggWhite,
    [TypesButton.FILL_YELLOW]: colors.brown,
    [TypesButton.FILL_DARK]: colors.eggWhite,
    [TypesButton.OUTLINE]: colors.brown,
    [TypesButton.NOCOLOR]: colors.black,
   
};

export const applyColor = ({ typeButton }) => `color: ${colorByType[typeButton]}`;
