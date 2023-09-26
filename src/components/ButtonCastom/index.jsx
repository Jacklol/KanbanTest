import { applyActiveStyle } from './applyActiveStyle';
import { applySizePadding } from './applySizePadding';
import { applyBorder } from './applyBorder';

import { SizesButton } from '../../constants/SizeButton';
import styled from 'styled-components';
import { applyBgColor } from './applyBgColor';

import { applyColor } from './applyColor';
import { applyDisabledColor } from './applyDisabledColor';
import { applyHoverBgColor } from './applyHoverBgColor';
import { applyHoverColor } from './applyHoverColor';

const px = (size) =>
  size < 0
    ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
    : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

const StyledButton =
  styled.button
  `
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  width: max-content;

  border-radius: ${px(1)};

  font-weight: 400;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;

  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};

  transition: background-color .4s ease, border .4s ease;

  ${({ size }) => (size === SizesButton.L ? px(16) : px(14))};

  user-select: none;
  
  ${applyColor};
  ${applyBgColor};
  ${applyHoverBgColor};
  ${applyHoverColor};
  ${applyDisabledColor}
  ${applyActiveStyle};
  ${applyBorder};
  ${applySizePadding};
`;

export const ButtonCastom = ({
  id,
  children,
  onClick,
  typeButton,
  disabled,
  type = 'button',
  size = SizesButton.L,
  formId,
  ...props
}) => (
  <StyledButton
    id={id}
    disabled={disabled}
    onClick={onClick}
    typeButton={typeButton}
    type={type}
    size={size}
    form={formId}
    {...props}
  >
    {children}
  </StyledButton>
);
