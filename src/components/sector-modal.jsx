import React from 'react';

import { px } from '../constants/Px';
import { Dropdown } from './dropdown';
import { ModalHeader } from './modal-header';
import { Sector } from './sector';

export const SectorModal = ({
  data,
  title,
  dropdownTitle,
  selectedItems,
  handleComponentClick,
}) => (
  <div>
    <ModalHeader title={title} />
    <div
      style={{
        paddingTop: px(10),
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

export default SectorModal;
