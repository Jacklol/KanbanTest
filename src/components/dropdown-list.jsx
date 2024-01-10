import React, { useState } from 'react';

import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';

export const DropdownList = ({ objectDropdownList, index, setActiveIndex }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState();
  function mainSelect() {
    if (isOpen) {
      setSelectedOption(objectDropdownList[index]?.title);
    }
    setIsOpen(!isOpen);
  }

  function select(e) {
    objectDropdownList?.map((elem, i) => {
      if (e === elem?.id) {
        setSelectedOption(elem?.title);
        // эта строчка нужна, нужно откоментить!!!!!!!!! setActiveIndex(i);
      }
    });
    setIsOpen(false);
  }
  return (
    <div
      style={{
        paddingTop: px(19),
      }}
    >
      <div
        className="flex flex-row items-center justify-between border-[1px] border-solid border-black border-opacity-30"
        onClick={mainSelect}
        aria-hidden
        style={{
          height: isOpen ? px(70) : px(60),
          paddingLeft: px(18),
          paddingRight: px(18),
        }}
      >
        <p
          className="font-normal"
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          {isOpen
            ? objectDropdownList[index]?.title
            : selectedOption || objectDropdownList[index]?.title}
        </p>
        {!isOpen && (
          <Icon width={px(8)} height={px(6)} viewBox="0 0 8 6" type={TypesIcon.ARROWDOWN} />
        )}
      </div>

      {isOpen &&
        objectDropdownList?.map(
          item =>
            item.id !== objectDropdownList[index]?.id && (
              <div>
                <div
                  className=" flex flex-row items-center justify-start border-[1px] border-t-[0px] border-solid border-black border-opacity-30"
                  onClick={() => select(item?.id)}
                  style={{
                    height: px(70),
                    paddingLeft: px(18),
                    paddingRight: px(18),
                  }}
                >
                  <p
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                    className="font-normal"
                  >
                    {item.title}
                  </p>
                </div>
              </div>
            ),
        )}
    </div>
  );
};

export default DropdownList;
