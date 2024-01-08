import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getSectors } from '../../actions/sector/thunks';
import { ModalPrice, RoundedButton, SectorModal } from '../../components';
import { Icon } from '../../components/Icon';
import { Modal, useModal } from '../../components/portals';
import { getDaysInMonth, selectionsDate, timeDate } from '../../constants/Component';
import { sectorModal } from '../../constants/Component/sector-modal';
import { px } from '../../constants/Px';
import { sectorsSelector } from '../../selectors/sector';
import { TypesIcon } from '../../types/TypesIcon';
import { getMonth } from '../../constants/Function';

export const SelectionPage = () => {
  const dispatch = useDispatch();
  const date = new Date();
  const hour = date?.getHours();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();
  // it is data for SectorModal
  const sectors = useSelector(sectorsSelector);
  const [openModals, setOpenModals] = useState([]); // состояние для хранения открытых модальных окон
  const { isOpen: price, openModal: openPrice, closeModal: closePrice } = useModal();
  const { isOpen: isOpenModal2, openModal: openModal2, closeModal: closeModal2 } = useModal();
  const { isOpen: isOpenModal3, openModal: openModal3, closeModal: closeModal3 } = useModal();

  const [isChecked, setIsChecked] = useState({ 1: false, 2: false, 3: false });
  const [isCheckedPrice, setIsCheckedPrice] = useState({ 0: false, 1: false, 2: false });
  const [showPicker, setShowPicker] = useState(false);
  const [pickerId, setPickerId] = useState(1);
  const [time, setTime] = useState({
    hour: `${hour}:00` || '1',
  });

  const [startDate, setStartDate] = useState({
    day: `${currentDay}` || '1',
    month: selectionsDate?.month[currentMonth] || 'Январь',
    year: `${currentYear}` || '2023',
  });

  const [endTime, setEndTime] = useState({
    hour: `${hour}:00` || '1',
  });

  const [endDate, setEndDate] = useState({
    day: `${currentDay}` || '1',
    month: selectionsDate?.month[currentMonth] || 'Январь',
    year: `${currentYear}` || '2023  ',
  });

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

  const [show] = useState(true);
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

  const openPicker = value => {
    setPickerId(value);
    setShowPicker(true);
  };

  const handleSelectedAll = () => {
    const allId = sectorModal?.map(item => item.id);
    setSelectedItems(allId);
  };

  const datePickerArray = [
    {
      singleItem: true,
      title: 'Время',
      data: timeDate,
      pickerValue: time,
      setPickerValue: setTime,
      date: undefined,
    },
    {
      singleItem: false,
      title: 'Календарь. Период',
      data: {
        ...selectionsDate,
        day: selectionsDate?.day?.slice(
          0,
          1 + getDaysInMonth(startDate?.year, getMonth(startDate?.month)),
        ),
      },
      pickerValue: startDate,
      setPickerValue: setStartDate,
      date: undefined,
    },
    {
      singleItem: true,
      title: 'Время',
      data: timeDate,
      pickerValue: endTime,
      setPickerValue: setEndTime,
    },
    {
      singleItem: false,
      title: 'Календарь. Период',
      data: {
        ...selectionsDate,
        day: selectionsDate?.day?.slice(
          0,
          1 + getDaysInMonth(endDate?.year, getMonth(endDate?.month)),
        ),
      },
      pickerValue: endDate,
      setPickerValue: setEndDate,
    },
  ];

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
          time={time}
          datePickerArray={datePickerArray}
          startDate={startDate}
          endTime={endTime}
          endDate={endDate}
          openPicker={openPicker}
          showPicker={showPicker}
          setShowPicker={setShowPicker}
          pickerId={pickerId}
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
                onClick={handleSelectedAll}
                type={TypesIcon.GROUP}
                viewBox="0 0 30.783 30.783"
                width={px(30.783)}
                height={px(30.783)}
              />
            </RoundedButton>
            {selectedItems?.length ? (
              <RoundedButton bgShadow>
                <Icon
                  onClick={() => {}}
                  type={TypesIcon.REMOVEALPHABET}
                  viewBox="0 0 26 41"
                  width={px(26)}
                  height={px(41)}
                />
              </RoundedButton>
            ) : (
              <RoundedButton bgShadow>
                <Icon
                  onClick={() => {}}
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
