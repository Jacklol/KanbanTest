import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getSectors } from '../../actions/sector/thunks';
import { RoundedButton, SectorModal } from '../../components';
import { Icon } from '../../components/Icon';
import { Modal, useModal } from '../../components/portals';
import { sectorModal } from '../../constants/Component/sector-modal';
import { px } from '../../constants/Px';
import { sectorsSelector } from '../../selectors/sector';
import { TypesIcon } from '../../types/TypesIcon';

export const SelectionPage = () => {
  const dispatch = useDispatch();
  // it is data for SectorModal
  const sectors = useSelector(sectorsSelector);
  const { isOpen, openModal, closeModal } = useModal();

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
        <Modal isOpen={isOpen} onClose={closeModal}>
          <h2>Modal Title</h2>
          <p>Modal Content</p>
        </Modal>

        <div>
          <SectorModal
            subTitle="Выбор"
            alternativeTitle="Рыбалка"
            dropdownTitle="Выберите сектор"
            selectedItems={selectedItems}
            data={sectorModal}
            handleComponentClick={handleComponentClick}
            buttonTitle="Применить"
            onClick={openModal}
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
                  type={TypesIcon.GROUP}
                  viewBox="0 0 30.783 30.783"
                  width={px(30.783)}
                  height={px(30.783)}
                />
              </RoundedButton>
              {selectedItems?.length ? (
                <RoundedButton bgShadow>
                  <Icon
                    onClick={() => {
                      setShow(false);
                      setShowSort(true);
                    }}
                    type={TypesIcon.REMOVEALPHABET}
                    viewBox="0 0 68 68"
                    width={px(68)}
                    height={px(68)}
                  />
                </RoundedButton>
              ) : (
                <RoundedButton bgShadow>
                  <Icon
                    onClick={() => {
                      setShow(false);
                      setShowSort(true);
                    }}
                    type={TypesIcon.ALPHABET}
                    viewBox="0 0 8.939 40.957"
                    width={px(8.939)}
                    height={px(40.957)}
                  />
                </RoundedButton>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
