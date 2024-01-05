import React, { useContext } from 'react';

import { px } from '../constants/Px';
import { Dropdown } from './dropdown';
import { Sector } from './sector';
import { StateContext } from './state-provider';

export const SectorModal = ({
  data,
  title,
  dropdownTitle,
  selectedItems,
  handleComponentClick,
}) => {
  const { dragControls } = useContext(StateContext);
  return (
    <div>
      <div
        style={{
          paddingTop: px(2),
          paddingBottom: px(22),
        }}
        className="flex justify-center"
      >
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
          className="font-light"
          onPointerDown={event => {
            dragControls.start(event);
          }}
        >
          {title || 'Пруд бобровый'}
        </p>
      </div>
      <div
        style={{
          overflowY: 'auto',
          height: '90vh',
        }}
      >
        <Dropdown title={dropdownTitle || 'Выберите сектор'} />
        <div
          style={{
            paddingTop: px(20),
            gap: px(10),
            paddingLeft: px(15),
            paddingBottom: px(80),
          }}
          className="flex  flex-wrap"
        >
          {data?.map(item => (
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
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectorModal;
