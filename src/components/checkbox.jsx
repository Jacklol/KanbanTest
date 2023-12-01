import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Checkbox = ({
  className,
  label,
  link,
  subLabel,
  checked,
  onChange,
  isChecked,
  onClick,
  selectCard,
  checkboxRegistrationPage,
  value,
  margin,
  ...props
}) => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <label className={`checkbox-label ${className || ''}`}>
      <input
        {...props}
        type='checkbox'
        className='checkbox-input'
        value={value}
        checked={checked}
        onChange={onChange}
      />
      <span
        className={`${
          selectCard ? 'checkbox-select-card' : `checkbox-custom  ${!margin && 'checkbox-margin'}`
        }`}
      ></span>
      {(label || checkboxRegistrationPage) && (
        <div>
          {(label || checkboxRegistrationPage) && (
            <span
              className={`checkbox-label-${
                checkboxRegistrationPage ? 'checked' : isChecked ? 'checked' : 'text'
              }`}
              dangerouslySetInnerHTML={{ __html: label }}
            />
          )}
          {link && (
            <Link
              to={checkboxRegistrationPage ? '/rules-conditions' : '/privacy'}
              className={`checkbox-label-${
                checkboxRegistrationPage ? 'checked' : isChecked ? 'underline' : 'link'
              }`}
            >
              {link}
            </Link>
          )}
          {subLabel && (
            <span
              className={`checkbox-label-${isChecked ? 'checked' : 'text'}`}
              dangerouslySetInnerHTML={{ __html: subLabel }}
            />
          )}
        </div>
      )}
    </label>
  );
};

export default Checkbox;
