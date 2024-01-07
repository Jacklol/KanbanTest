import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getSectors } from '../../actions/sector/thunks';
import {
  Button,
  Checkbox,
  Dropdown,
  ModalHeader,
  ModalPrice,
  PriceMenu,
  RoundedButton,
  SectorModal,
} from '../../components';
import { Icon } from '../../components/Icon';
import { Modal, useModal } from '../../components/portals';
import { sectorModal } from '../../constants/Component/sector-modal';
import { px } from '../../constants/Px';
import { sectorsSelector } from '../../selectors/sector';
import { TypesIcon } from '../../types/TypesIcon';
import { priceMenuData } from '../../constants/Component';

export const SelectionPage = () => {
  const dispatch = useDispatch();
  // it is data for SectorModal
  const sectors = useSelector(sectorsSelector);
  const [openModals, setOpenModals] = useState([]); // состояние для хранения открытых модальных окон
  const { isOpen: price, openModal: openPrice, closeModal: closePrice } = useModal();
  const { isOpen: isOpenModal2, openModal: openModal2, closeModal: closeModal2 } = useModal();
  const { isOpen: isOpenModal3, openModal: openModal3, closeModal: closeModal3 } = useModal();

  const [isChecked, setIsChecked] = useState({ 1: false, 2: false, 3: false });
  const [isCheckedPrice, setIsCheckedPrice] = useState({ 0: false, 1: false, 2: false });

  const checkPrice = index => {
    const updatedState = {};

    for (const key in isCheckedPrice) {
      updatedState[key] = key == index;
    }
    setIsCheckedPrice(updatedState);
  };

  const checkCard = id => {
    const updatedState = {};
    for (const key in isChecked) {
      updatedState[key] = key == id;
    }
    setIsChecked(updatedState);
  };
  // функция для закрытия всех модальных окон кроме переданного
  const closeOtherModals = modalIndex => {
    setOpenModals([modalIndex]);
  };

  const [show, setShow] = useState(true);
  const [showSort, setShowSort] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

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
    <div>
      <Modal isOpen={price} onClose={closePrice}>
        <ModalPrice
          header="Цена. Скидка. Акции"
          dropdownTitle="Пруд бобровый"
          checkPrice={checkPrice}
          isCheckedPrice={isCheckedPrice}
          checkCard={checkCard}
          isChecked={isChecked}
          buttonTitle="Применить"
        />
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
          onClick={() => {
            closeOtherModals(0);
            openPrice();
          }}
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
                  viewBox="0 0 26 41"
                  width={px(26)}
                  height={px(41)}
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
    </div>
  );
};
