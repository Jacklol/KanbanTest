import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getSectors } from '../../actions/sector/thunks';
import { Button, Dropdown, PriceMenu, RoundedButton, SectorModal } from '../../components';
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
  const [activeModal, setActiveModal] = useState(null);
  console.log('activeModal', activeModal);

  const closeModal = () => {
    setActiveModal();
  };
  const openModal = modalId => {
    console.log('openModal', modalId);
    closeModal(null); // закрыть предыдущее модальное окно
    setActiveModal(modalId);
  };

  const { isOpen: isOpenPriceModal } = useModal();
  console.log('isOpenPriceModal', isOpenPriceModal);
  const { isOpen: isOpenModal2 } = useModal();
  const { isOpen: isOpenModal3 } = useModal();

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
    <div className="global-container ">
      <main>
        <Modal isOpen={activeModal === 'price'}>
          <div
            style={{
              overflowY: 'auto',
              height: '100vh',
              maxHeight: '-webkit-fill-available',
            }}
          >
            <PriceMenu />
            <Dropdown title="Выберите сектор" />
            <div
              style={{
                paddingLeft: px(15),
                paddingRight: px(15),
              }}
              className="flex items-center justify-between"
            >
              <p style={{ fontSize: px(32), lineHeight: px(43) }} className="font-light">
                Тарифы
              </p>
              <p
                style={{ fontSize: px(15), lineHeight: px(20) }}
                className="font-normal text-[#0A84FE]"
              >
                показать
              </p>
            </div>
            <div
              style={{
                paddingLeft: px(15),
                paddingRight: px(15),
                fontSize: px(15),
                lineHeight: px(20),
              }}
              className="font-normal"
            >
              <p>Выберите периоды. Установите цены и условия:</p>
              <Button
                className="w-full border-[1px] border-solid border-[#dddddd]"
                marginTop={10}
                height={60}
                borderRadius={0}
                onClick={() => {}}
              >
                Создать новую группу
              </Button>
            </div>
          </div>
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
            onClick={() => openModal('price')}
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
      </main>
    </div>
  );
};
