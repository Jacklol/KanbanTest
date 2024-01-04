// eslint-disable-next-line import/no-extraneous-dependencies
import React, { useContext, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router';

import { Sector } from '../../components';
import { DraggableModal } from '../../components/draggable-modal';
import { Icon } from '../../components/Icon';
import { StateContext } from '../../components/state-provider';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';

export const SectorPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { dragControls } = useContext(StateContext);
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
                >
                  Отдых
                </p>
              </div>
              <div
                style={{
                  overflowY: 'auto',
                  height: '100vh',
                }}
              >
                <div
                  style={{
                    marginLeft: px(15),
                    marginRight: px(15),
                    padding: `${px(17)} ${px(18)}`,
                  }}
                  className="flex items-center border-[1px] border-solid border-black border-opacity-30"
                  onPointerDown={e => {
                    dragControls.start(e);
                  }}
                >
                  <div className="flex w-full items-center justify-between">
                    <div>
                      <p
                        style={{
                          fontSize: px(20),
                          lineHeight: px(26),
                        }}
                        className="font-normal"
                      >
                        Поле большое
                      </p>
                    </div>
                    <Icon
                      type={TypesIcon.ARROWDOWN}
                      width={px(8)}
                      height={px(6)}
                      viewBox="0 0 8 6"
                    />
                  </div>
                </div>
                <div
                  style={{
                    paddingTop: px(20),
                    gap: px(10),
                    paddingLeft: px(15),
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
                s
              </div>
            </div>
          </DraggableModal>
        </div>
      </main>
    </div>
  );
};
