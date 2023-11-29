import React, { useState } from 'react';
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';
import { px } from '../constants/Px';

export const FooterDropdown = ({
  options,
  label,
  labelFontSize,
  labelLineHeight,
  optionsColorBlack,
  fill,
  paddingTop,
  paddingBottom,
  borderTop,
  borderBottom,
  color,
  footerIcon,
  isDropdownIcon,
  value,
  fontSize,
  lineHeight,
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOptionClick = () => {
    setIsOpen(false);
  };
  const handleClose = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div
      className={` border-solid border-[black] border-opacity-30 ${borderTop && 'border-t-[1px]'} ${
        borderBottom && 'border-b-[1px]'
      }  dropdown-container ${isOpen && 'active'}`}
      style={{
        paddingTop: paddingTop && px(paddingTop),
        paddingBottom: paddingBottom && px(paddingBottom),
      }}
    >
      <div className={` dropdown-header ${isOpen && 'active'}`}>
        {label && (
          <h3
            style={{
              fontSize: labelFontSize && px(labelFontSize),
              lineHeight: labelLineHeight && px(labelLineHeight),
              color: color && color,
            }}
          >
            {label}
          </h3>
        )}

        {footerIcon || isDropdownIcon ? (
          <div className='footer-dropdown-svg' onClick={handleClose}>
            {footerIcon ? (
              <Icon
                type={TypesIcon.DROPDOWN}
                width={px(12)}
                height={px(7)}
                viewBox={'0 0 12 7'}
                fill={fill || 'white'}
              />
            ) : (
              <Icon width={px(8)} height={px(6)} viewBox='0 0 8 6' type={TypesIcon.ARROWDOWN} />
            )}
          </div>
        ) : (
          <p
            className='font-normal'
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            {value}
          </p>
        )}
      </div>
      {isOpen && (
        <>
        <ul className='dropdown-options'>
          {options?.map((option, key) => (
            <a href={option?.link} key={key}>
              <li
                key={option?.value}
                onClick={() => handleOptionClick(option)}
                className={`${optionsColorBlack ? 'text-[#000]' : 'text-[#9b9b9b]'}`}
                style={{
                  fontSize: fontSize && px(fontSize),
                  lineHeight: lineHeight && px(lineHeight),
                }}
              >
                {option.label}
              </li>
            </a>
          ))}
        </ul>
        {children}
</>
      )}
    </div>
  );
};

export default FooterDropdown;
