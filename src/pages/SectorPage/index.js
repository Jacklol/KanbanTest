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
              <Sector
                onClick={handleComponentClick}
                type={TypesIcon.FREEZONE}
                price="1122"
                active
              />
              <Sector
                onClick={handleComponentClick}
                type={TypesIcon.BUILDING}
                sectorNumber="5"
                price="10235"
                active
              />
              <Sector
                type={TypesIcon.SECTOR}
                viewBox="0 0 34.013 26.71"
                iconHeight={px(26.71)}
                iconWidth={px(34.013)}
                sectorNumber="5"
                price="10235"
                active
              />
            </div>
          </DraggableModal>
        </div>
      </main>
    </div>
  );
};
