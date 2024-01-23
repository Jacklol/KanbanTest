import React, { useEffect, useMemo, useState } from 'react';

import { Checkbox } from '../../../../../../../../../../components/checkbox';
import { assistantData } from '../../../../../../../../../../constants/Component/date-picker';
import { Picker } from '../../../../../../../../../shared';
import { px } from '../../../../../../../../../utils';

export const Field = ({
  label,
  checked: defaultChecked = false,
  onChange,
  picker,
  noCheckbox,
  freeZone,
}) => {
  const [checked, setChecked] = useState(defaultChecked);
  const [showPicker, setShowPicker] = useState(false);
  const [pickerValue, setPickerValue] = useState(picker?.value);

  const formattedPickerValue = useMemo(
    () => picker?.formatValue(pickerValue),
    [pickerValue, picker?.formatValue],
  );

  useEffect(() => {
    setPickerValue(picker?.value);
  }, [picker?.value]);

  useEffect(() => {
    if (picker?.onChange) picker?.onChange(formattedPickerValue);
  }, [formattedPickerValue]);

  useEffect(() => {
    setChecked(defaultChecked);
  }, [defaultChecked]);

  useEffect(() => {
    if (onChange) onChange(checked);
  }, [checked]);

  return (
    <div
      aria-hidden
      className={`search-menu-filter-block-item ${checked ? 'selected' : ''}`}
      onClick={() => !noCheckbox && setChecked(!checked)}
    >
      <h5
        style={{
          color: noCheckbox && 'black',
        }}
      >
        {label}
      </h5>
      {!noCheckbox && <Checkbox className="search-menu-filter-block-checkbox" checked={checked} />}
      {picker && (
        <>
          <p
            aria-hidden
            onClick={() => setShowPicker(true)}
            className={`pointer-events-auto absolute z-[2] font-normal ${
              freeZone && formattedPickerValue === '0' ? 'text-[#FA0303]' : 'text-[#0A84FE]'
            }`}
            style={{ right: px(79), fontSize: px(20), lineHeight: px(26) }}
          >
            {formattedPickerValue}
          </p>
          <Picker
            title={picker?.title}
            data={picker?.data}
            value={pickerValue}
            singleItem
            onChange={setPickerValue}
            show={showPicker}
            onClose={() => setShowPicker(false)}
            button
            isLine
          />
        </>
      )}
    </div>
  );
};

export default Field;
