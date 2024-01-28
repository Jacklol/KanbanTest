import React, { useRef } from 'react';

import { px } from '../constants/Px';
import { Icon } from '../new-architecture/shared';
import { TypesIcon } from '../types/TypesIcon';
import { Checkbox } from './checkbox';
import { RoundedButton } from './rounded-button';

export const SelectPhotoForCard = ({ selectedOption, handleOptionChange }) => {
  const inputRef = useRef(null);
  return (
    <div>
      <div
        style={{
          marginBottom: px(31),
        }}
        className="flex flex-col "
      >
        <div className="flex ">
          <div
            style={{
              width: px(163),
            }}
            className="flex flex-col"
          >
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                paddingBottom: px(4),
              }}
              className="font-normal"
            >
              Фото
            </p>
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
              className="font-normal"
            >
              С моим логотипом
            </p>
          </div>
          <Checkbox
            margin
            checked={selectedOption === 'logo'}
            value="logo"
            onChange={e => handleOptionChange(e)}
            style={{
              margin: '0px',
            }}
          />
        </div>
      </div>
      <div className="flex  flex-col ">
        <div className="flex items-center ">
          <div
            style={{
              width: px(163),
            }}
            className="flex flex-col"
          >
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                paddingBottom: px(4),
              }}
              className="font-normal"
            >
              Фото
            </p>
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
              className="font-normal"
            >
              Без логотипа
            </p>
          </div>

          <div className="flex flex-1 items-center  justify-between">
            <Checkbox
              margin
              checked={selectedOption === 'noLogo'}
              value="noLogo"
              onChange={e => handleOptionChange(e)}
              style={{
                margin: '0px',
              }}
            />
            <RoundedButton ref={inputRef} onClick={() => {}} bgShadow>
              <label
                htmlFor="upload-photo"
                style={{
                  width: px(26.827),
                  height: px(23.512),
                }}
                className="flex items-center justify-center"
              >
                <Icon
                  fill="#0A84FE"
                  type={TypesIcon.GALLERY}
                  viewBox="0 0 26.827 23.512"
                  width={px(26.827)}
                  height={px(23.512)}
                />
                <input
                  className="leading-0 m-0 h-0 w-0 overflow-hidden p-0 opacity-0"
                  ref={inputRef}
                  id="upload-photo"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={() => {}}
                />
              </label>
            </RoundedButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectPhotoForCard;
