import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getSectors } from '../../actions/sector/thunks';
import { SectorModal } from '../../components';
import { DraggableModal } from '../../components/draggable-modal';
import { sectorModal } from '../../constants/Component/sector-modal';
import { sectorsSelector } from '../../selectors/sector';

export const SectorPage = () => {
  const dispatch = useDispatch();
  // it is data for SectorModal
  const sectors = useSelector(sectorsSelector);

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

  useEffect(() => {
    dispatch(getSectors({ id: 1 }));
  }, []);

  return (
    <div className="global-container ">
      <main>
        <div>
          <DraggableModal show={show} onClose={handleClose}>
            <SectorModal
              title="Пруд бобровый"
              dropdownTitle="Выберите сектор"
              selectedItems={selectedItems}
              data={sectorModal}
              handleComponentClick={handleComponentClick}
            />
          </DraggableModal>
        </div>
      </main>
    </div>
  );
};
