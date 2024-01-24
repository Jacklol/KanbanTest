import React, { useState } from 'react';

import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';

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
  onClick,
  noOpenOption,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div
      className={`border-solid border-black  ${
        borderTop && 'border-t-opacity-30 border-t-[1px]'
      } dropdown-container ${isOpen ? 'active' : ''}`}
      style={{
        paddingTop: paddingTop && px(paddingTop),
        paddingBottom: paddingBottom && px(paddingBottom),
        borderTop: !borderTop && 0,
        borderBottom: !borderBottom && 0,
        borderColor: 'rgb(0,0,0,0.3)',
      }}
      onClick={noOpenOption ? onClick : handleClose}
      onKeyDown={noOpenOption ? onClick : handleClose}
    >
      <div className={` dropdown-header ${isOpen && 'active'}`}>
        {label && (
          <h3
            style={{
              fontSize: labelFontSize && px(labelFontSize),
              lineHeight: labelLineHeight && px(labelLineHeight),
              color,
            }}
          >
            {label}
          </h3>
        )}

        {footerIcon || isDropdownIcon ? (
          <div className="footer-dropdown-svg">
            {footerIcon ? (
              <Icon
                type={TypesIcon.DROPDOWN}
                width={px(12)}
                height={px(7)}
                viewBox="0 0 12 7"
                fill={fill || 'white'}
              />
            ) : (
              <Icon width={px(8)} height={px(6)} viewBox="0 0 8 6" type={TypesIcon.ARROWDOWN} />
            )}
          </div>
        ) : (
          <p
            className="font-normal"
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            {value}
          </p>
        )}
      </div>
      {isOpen &&
        (children || (
          <>
            <ul className="dropdown-options">
              {options?.map(option => (
                <a href={option?.link} key={option?.value}>
                  <li
                    key={option?.value}
                    onClick={() => handleOptionClick(option)}
                    className={`${optionsColorBlack ? 'text-[#000]' : 'text-[#9b9b9b]'} hover:text-white duration-300`}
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
        ))}
    </div>
  );
};

export default FooterDropdown;
