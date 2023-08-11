import React from 'react';

export const Checkbox = ({ className, ...props }) => {
  return <input {...props} type="checkbox" className="checkbox" />;
};
