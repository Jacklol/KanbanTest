import React from 'react';

import { Checkbox } from '../../../components/checkbox';
import { px } from '../../utils';

export const FieldView = ({ label, pickerValue, noCheckbox }) => (
  <div className="search-menu-filter-block-item disabled">
    <h5 className="text-[#ffffff]">{label}</h5>
    {!noCheckbox && <Checkbox className="search-menu-filter-block-checkbox" checked />}
    {pickerValue && label !== 'Номер' ? (
      <p
        className=" absolute z-[2] font-normal text-[#ffffff]"
        style={{ right: px(79), fontSize: px(20), lineHeight: px(26) }}
      >
        {pickerValue}
      </p>
    ) : (
      <p
        className=" absolute z-[2] font-normal text-[#ffffff]"
        style={{ left: px(121), fontSize: px(20), lineHeight: px(26) }}
      >
        {pickerValue}
      </p>
    )}
  </div>
);

export default FieldView;
