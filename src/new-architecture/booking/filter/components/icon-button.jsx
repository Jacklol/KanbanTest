import { px } from '@utils';
import React, { useState } from 'react';

export const IconButton = ({ icon, clickHandler }) => {
  const [checked, setChecked] = useState(false);

  return (
    <button
      type="button"
      disabled={!icon?.active}
      onClick={() => {
        clickHandler(checked);
        // TODO: Add logick for filters
        setChecked(!checked);
      }}
      className="flex items-center justify-center"
      style={{
        opacity: icon?.active ? '100%' : '50%',
        width: px(42),
        height: px(43),
        borderRadius: px(10),
        borderWidth: px(1),
        borderColor: checked ? '#0A84FE' : '#444444',
      }}
    >
      {icon.iconJsx}
    </button>
  );
};

export default IconButton;
