import React from 'react';
import { Link } from 'react-router-dom';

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
  ...props
}) => {


  return (
    <label className={`checkbox-label ${className || ''}`}>
      <input
        {...props}
        type='checkbox'
        className='checkbox-input'
        checked={checked}
        onChange={onChange}
      />
      <span className={`${selectCard?'checkbox-select-card':'checkbox-custom'}`}></span>
      {label && (
        <div>
          {label && (
            <span
              className={`checkbox-label-${isChecked ? 'checked' : 'text'}`}
              dangerouslySetInnerHTML={{ __html: label }}
            />
          )}
          {link && (
            <Link to='/privacy' className={`checkbox-label-${isChecked ? 'underline' : 'link'}`}>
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
