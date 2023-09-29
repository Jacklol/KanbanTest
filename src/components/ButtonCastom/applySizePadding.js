import { css } from 'styled-components';
import { SizesButton } from '../../constants/SizeButton';

const px = (size) =>
size < 0
  ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
  : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

const paddingSize = {
    [SizesButton.S]: css`padding: ${px(12)} ${px(40)};`,
    [SizesButton.M]: css`padding: ${px(16)} ${px(64)};`,
    [SizesButton.L]: css`padding: ${px(11)} ${px(80)};`,
    [SizesButton.M]: css`padding: ${px(0)} ${px(5)};`,
};

export const applySizePadding = ({ size = SizesButton.S }) => paddingSize[size];
