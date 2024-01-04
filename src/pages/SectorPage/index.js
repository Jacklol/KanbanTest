// eslint-disable-next-line import/no-extraneous-dependencies
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router';

import { Sector } from '../../components';
import { DraggableModal } from '../../components/draggable-modal';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';

export const SectorPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // const { id, index } = useParams();
  const [show, setShow] = useState(true);
  const [selectedItems, setSelectedItems] = useState([]);

  const handleClose = () => {
    setShow(false);
  };

  const handleComponentClick = id => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(item => item !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };
  const arrayMock = [
    {
      id: 100,
      price: '1000',
      type: TypesIcon.FREEZONE,
      sectorNumber: 5,
      active: true,
    },
    {
      id: 101,
      price: '12345',
      type: TypesIcon.BUILDING,
      sectorNumber: 12,
      active: true,
    },
    {
      id: 102,
      price: '12345',
      type: TypesIcon.SECTOR,
      sectorNumber: 3,
      active: true,
    },
    {
      id: 103,
      price: '12345',
      sectorNumber: 1,
      type: TypesIcon.SECTOR,
      active: true,
    },
  ];

  return (
    <div className="global-container ">
      <main>
        <div>
          <DraggableModal show={show} onClose={handleClose}>
            <div
              style={{
                gap: px(10),
                padding: px(15),
              }}
              className="flex  flex-wrap"
            >
              {arrayMock?.map(item => (
                <Sector
                  key={item?.id}
                  sectorNumber={item?.sectorNumber}
                  onClick={() => {
                    handleComponentClick(item?.id);
                  }}
                  type={item?.type}
                  price={item?.price}
                  active={selectedItems?.includes(item?.id)}
                />
              ))}
            </div>
          </DraggableModal>
        </div>
      </main>
    </div>
  );
};
