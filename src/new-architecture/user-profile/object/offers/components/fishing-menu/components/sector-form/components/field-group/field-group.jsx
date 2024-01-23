/* eslint-disable no-unsafe-optional-chaining */
import React, { useEffect, useState } from 'react';

import { Checkbox } from '../../../../../../../../../../components/checkbox';
import { TypesIcon } from '../../../../../../../../../../types/TypesIcon';
import { Icon } from '../../../../../../../../../shared';
import { px } from '../../../../../../../../../utils';
import { Field } from '../field';

export const FieldGroup = ({
  items,
  onChange,
  multiple,
  radio,
  value: defaultValue,
  title,
  freeZone,
}) => {
  const [value, setValue] = useState(multiple ? defaultValue || [] : [defaultValue || '']);

  useEffect(() => {
    if (defaultValue) {
      if (Array.isArray(defaultValue)) {
        if (defaultValue?.join('') !== value?.join('')) setValue(defaultValue);
      } else setValue(defaultValue);
    }
  }, [defaultValue]);

  useEffect(() => {
    if (onChange) onChange(multiple ? value : value[0]);
  }, [value]);

  return radio ? (
    <div
      style={{
        marginBottom: px(40),
      }}
      className="search-menu-filter-block-game"
    >
      {items?.map?.(option => {
        const checked = value?.includes(option.value);

        return (
          <div
            aria-hidden
            key={option.label}
            className={`search-menu-filter-block-game-item ${checked ? 'selected' : ''}`}
            onClick={() => setValue(option.value)}
          >
            <div className="search-menu-filter-block-game-content">
              <div className="search-menu-filter-block-game-svg">
                <Icon
                  type={TypesIcon.GAMES}
                  width={px(24.128)}
                  height={px(26.848)}
                  viewBox="0 0 24.128 26.848"
                />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{option.label}</p>
              </div>
            </div>
            <Checkbox checked={checked} />
          </div>
        );
      })}
    </div>
  ) : (
    <div className="search-menu-filter-block">
      <div className="search-menu-filter-block-top">
        <h4
        // style={{
        //   color: save && filter.id !== 3 && scrollIndex.includes(filter.value) && 'red',
        // }}
        // ref={filter.value === Math.min(...scrollIndex) ? scrollRef : null}
        >
          {title}
        </h4>
        {value && (
          <div aria-hidden className="search-menu-filter-block-reset" onClick={() => setValue([])}>
            сбросить
          </div>
        )}
      </div>
      <div className="search-menu-filter-block-bottom">
        {items.map(option => {
          const checked = value?.includes(option.value);

          return (
            <Field
              {...option}
              checked={checked}
              key={option.label}
              onChange={c => {
                console.log('CHANGING VALUE', c);

                // setValue(multiple ? c
                //   ? [...value?.filter(i => i !== option?.value), option?.value]
                //   : value?.filter(i => i !== option?.value) : (c ? option?.value : ));

                setValue(
                  multiple
                    ? c
                      ? [...value?.filter(i => i !== option?.value), option?.value]
                      : value?.filter(i => i !== option?.value)
                    : c
                      ? [option?.value]
                      : value?.filter(i => i !== option?.value),
                );
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default FieldGroup;
