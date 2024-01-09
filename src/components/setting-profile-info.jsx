import React from 'react';
import { px } from '../constants/Px';
import StyledInput from './styled-input';

export const SettingProfileInfo = ({
  isBigMarginBottom,
  isSettingsProfilePage,
  onePlaceholder,
  valuesObj,
  titles,
  placeholders,
  values,
  setValues,
  isMarginBottom,
  navigateChangeEmail,
  isBorder,
  onClick,
}) => {
  const valuesEntries = Object.entries(valuesObj);

  const handleInputChange = (key, value) => {
    console.log(key, value, '23322332323');
    setValues(prevInputs => ({
      ...prevInputs,
      [key]: key === 'surname' && value?.slice(0, 15),
    }));
  };
  return (
    <div
      style={{
        marginTop: px(16),
      }}
      className="flex flex-col "
    >
      <div className="min-w-full ">
        {valuesEntries.map(([key, value], index) => {
          return (
            <div
              className={`${index === 3 && 'cursor-pointer'}`}
              onClick={
                navigateChangeEmail && index === 3
                  ? navigateChangeEmail
                  : onClick
                    ? () => {
                        onClick(index);
                      }
                    : () => {}
              }
              key={key}
            >
              <StyledInput
                isBorder={isBorder}
                cursorPointer={index === 3}
                phoneInput={key === 'phone'}
                title={titles ? titles[index] : null}
                isBigMarginBottom={isBigMarginBottom && index === 1 ? isBigMarginBottom : null}
                placeholder={onePlaceholder ? onePlaceholder : placeholders[index]}
                value={
                  typeof values[key] === 'string' && values[key]
                    ? values[key]?.charAt(0)?.toUpperCase() + values[key]?.slice(1)
                    : ''
                }
                onChange={e => handleInputChange(key, e.target.value)}
                isMarginBottom={isMarginBottom}
                isSettingsProfilePage={isSettingsProfilePage}
                textOpacity={50}
                disabled={placeholders?.[index] === 'Введите телефон…'}
                placeholderOpacity={50}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SettingProfileInfo;
