import React from 'react';

import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Button } from './button';
import { Dropdown } from './dropdown';
import { Icon } from './Icon';
import { ModalHeader } from './modal-header';
import { Sector } from './sector';

export const SectorModal = ({
  data,
  title,
  alternativeTitle,
  subTitle,
  dropdownTitle,
  selectedItems,
  handleComponentClick,
  handleNavigateBack,
  buttonTitle,
  onClick,
}) => (
  <div>
    {title && <ModalHeader title={title} />}
    {alternativeTitle && (
      <div className="home-add-popup-container" style={{ height: px(60) }}>
        <div className="home-add-popup-container-overflow" style={{ height: px(60) }}>
          <div className="home-add-popup-content">
            <p className="absolute w-full text-center leading-[27px]" style={{ top: px(21) }}>
              {alternativeTitle}
            </p>
            <div
              className="search-menu-item-preferences-close"
              onClick={handleNavigateBack}
              aria-hidden
            >
              <Icon type={TypesIcon.CLOSE} width={px(17)} height={px(17)} viewBox="0 0 17 17" />
            </div>
          </div>
        </div>
      </div>
    )}
    <div
      style={{
        maxWidth: '768px',
        paddingTop: px(alternativeTitle ? 60 : 10),
        overflowY: 'auto',
        height: '100vh',
        maxHeight: '-webkit-fill-available',
      }}
    >
      {subTitle && (
        <div
          style={{
            paddingTop: px(20),
            paddingBottom: px(18),
          }}
        >
          <p
            style={{
              fontSize: px(32),
              lineHeight: px(43),
            }}
            className="text-center"
          >
            {subTitle}
          </p>
        </div>
      )}
      <div
        style={{
          paddingLeft: px(15),
          paddingRight: px(15),
        }}
      >
        {dropdownTitle && <Dropdown title={dropdownTitle} />}
        <div
          style={{
            paddingTop: px(20),
            gap: px(10),
            paddingBottom: px(80),
          }}
          className="flex flex-wrap"
        >
          {/* {data?.map(item => (
            <Sector
              key={item?.id}
              sectorNumber={item?.sectorNumber}
              discount={item?.discount}
              onClick={() => {
                handleComponentClick(item?.id);
              }}
              type={item?.type}
              price={item?.price}
              active={selectedItems?.includes(item?.id)}
            />
          ))} */}
          {buttonTitle && (
            <div
              style={{
                marginRight: px(15),
              }}
              className="w-full"
            >
              <Button
                className="w-full border-[1px] border-solid border-[#dddddd]"
                marginTop={10}
                height={60}
                borderRadius={0}
                onClick={onClick}
              >
                {buttonTitle}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);

export default SectorModal;
