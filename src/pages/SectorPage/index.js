import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getSectors } from '../../actions/sector/thunks';
import { RoundedButton, SectorModal, SortModal } from '../../components';
import { DraggableModal } from '../../components/draggable-modal';
import { Icon } from '../../components/Icon';
import { Modal } from '../../components/portals';
import { sortValues } from '../../constants/Component/sector';
import { sectorModal } from '../../constants/Component/sector-modal/index';
import { px } from '../../constants/Px';
import { sectorsSelector } from '../../selectors/sector';
import { TypesIcon } from '../../types/TypesIcon';

export const SectorPage = () => {
  const dispatch = useDispatch();
  // it is data for SectorModal
  const sectors = useSelector(sectorsSelector);

  const [show, setShow] = useState(true);
  const [showSort, setShowSort] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  const handleClose = () => {
    show(false);
  };
  const handleCloseSort = () => {
    setShowSort(false);
  };
  const [selectedOption, setSelectedOption] = useState('default');

  const handleOptionChange = event => setSelectedOption(event.target.value);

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
          <Modal isOpen={show} onClose={handleClose}>
            <SectorModal
              title="Пруд бобровый"
              dropdownTitle="Выберите сектор"
              selectedItems={selectedItems}
              data={sectorModal}
              handleComponentClick={handleComponentClick}
            />
            <div className="bottom_overlay-buttons">
              <div
                style={{
                  gap: px(10),
                }}
                className="flex"
              >
                <RoundedButton bgShadow>
                  <Icon
                    type={TypesIcon.ADDPLUS}
                    viewBox="0 0 27 27"
                    width={px(27)}
                    height={px(27)}
                  />
                </RoundedButton>
                {sectorModal.length > 0 && (
                  <RoundedButton bgShadow>
                    <Icon
                      onClick={() => {
                        setShow(false);
                        setShowSort(true);
                      }}
                      type={TypesIcon.FILTER}
                      viewBox="0 0 25 24"
                      width={px(25)}
                      height={px(24)}
                    />
                  </RoundedButton>
                )}
              </div>
            </div>
          </Modal>
          <DraggableModal show={showSort} onClose={handleCloseSort}>
            <SortModal
              title="Сортировка"
              data={sortValues}
              selectedOption={selectedOption}
              handleOptionChange={handleOptionChange}
            />
          </DraggableModal>
        </div>
      </main>
    </div>
  );
};
