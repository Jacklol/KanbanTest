import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getSectors } from '../../actions/sector/thunks';
import { DatePicker, ModalPrice, RoundedButton, SectorModal } from '../../components';
import { Icon } from '../../components/Icon';
import { Modal, useModal } from '../../components/portals';
import { getDaysInMonth, selectionsDate, timeDate } from '../../constants/Component';
import {
  checkoutTimeLimitData,
  periodEndData,
  periodStartData,
  priceData,
  weekendExtraChargeData,
} from '../../constants/Component/date-picker';
import { sectorModal } from '../../constants/Component/sector-modal';
import { getMonth } from '../../constants/Function';
import { px } from '../../constants/Px';
import { sectorsSelector } from '../../selectors/sector';
import { TypesIcon } from '../../types/TypesIcon';

export const SelectionPage = () => {
  const dispatch = useDispatch();
  const date = new Date();
  const hour = date?.getHours();
  // it is data for SectorModal
  const sectors = useSelector(sectorsSelector);
  const [openModals, setOpenModals] = useState([]); // состояние для хранения открытых модальных окон
  const { isOpen: price, openModal: openPrice, closeModal: closePrice } = useModal();
  const { isOpen: isOpenModal2, openModal: openModal2, closeModal: closeModal2 } = useModal();
  const { isOpen: isOpenModal3, openModal: openModal3, closeModal: closeModal3 } = useModal();

  const [isChecked, setIsChecked] = useState({ 1: false, 2: false, 3: false });
  const [isCheckedPrice, setIsCheckedPrice] = useState({ 0: false, 1: false, 2: false });
  const [showPicker, setShowPicker] = useState(true);
  const [pickerId, setPickerId] = useState(2);
  const [selectedItems, setSelectedItems] = useState([]);

  const [pickerDate, setPickerDate] = useState({
    periodStart: '07:00',
    periodEnd: '09:00',
    //    три параметра для цены
    firstNumber: '25',
    secondNumber: '0',
    thirdNumber: '0',
    weekendExtraCharge: '20%',

    checkoutPenalty: '700',
    checkoutTimeLimit: '2',

    cost: 2555,
    objectCheckoutPenalty: '0',
    objectCheckoutTimeLimit: 0,
  });
  console.log(pickerDate, 'pickerDate');

  const drumData = [
    {
      pickerId: 0,
      title: 'Начало периода',
      data: periodStartData,
      pickerValue: pickerDate,
    },
    {
      pickerId: 1,
      title: 'Конец периода',
      data: periodEndData,
      pickerValue: pickerDate,
    },
    {
      pickerId: 2,
      title: 'Стоимость аренды',
      data: priceData,
      pickerValue: pickerDate,
    },
    {
      pickerId: 3,
      title: 'Наценка на выходные',
      data: weekendExtraChargeData,
      pickerValue: pickerDate,
    },
    {
      pickerId: 4,
      title: 'Штраф за поздний выезд (1 час)',
      data: weekendExtraChargeData,
      pickerValue: pickerDate,
    },
    {
      pickerId: 5,
      title: 'Предельное время позднего выезда',
      data: checkoutTimeLimitData,
    },

    // {
    //   title: 'Помощник (1 чел.)',
    //   data: assistantData,

    //   pickerValue: date?.assistant,
    // },
    // {
    //   title: 'Lfnf',
    //   data: arrayTest,

    //   pickerValue: date?.test,
    // },
  ];

  const onchangeValue = value => {
    console.log(value, 'value222');

    if (pickerId === 0) {
      setPickerDate({
        ...pickerDate,
        periodStart: value?.periodStart,
      });
    } else if (pickerId === 1) {
      setPickerDate({
        ...pickerDate,
        periodEnd: value?.periodEnd,
      });
    } else if (pickerId === 2) {
      setPickerDate({
        ...pickerDate,
        firstNumber: value?.firstNumber,
        secondNumber: value?.secondNumber,
        thirdNumber: value?.thirdNumber,
      });
    } else if (pickerId === 3) {
      setPickerDate({
        ...pickerDate,
        weekendExtraCharge: value?.weekendExtraCharge,
      });
    } else if (pickerId === 4) {
      setPickerDate({
        ...pickerDate,
        checkoutPenalty: value?.checkoutPenalty,
      });
    } else if (pickerId === 5) {
      setPickerDate({
        ...pickerDate,
        checkoutTimeLimit: value?.checkoutTimeLimit,
      });
    }
  };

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

  const [showSort, setShowSort] = useState(false);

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

  useEffect(() => {
    dispatch(getSectors({ id: 1 }));
  }, []);

  return (
    <div>
      <DatePicker
        singleItem
        title={drumData?.[pickerId]?.title}
        show={showPicker}
        setShow={setShowPicker}
        data={drumData?.[pickerId]?.data}
        setPickerValue={onchangeValue}
        pickerValue={{
          firstNumber: pickerDate?.firstNumber,
          secondNumber: pickerDate?.secondNumber,
          thirdNumber: pickerDate?.thirdNumber,
        }}
        buttonTitle="Применить"
      />
      <Modal isOpen={price} onClose={closePrice}>
        <ModalPrice
          header="Цена. Скидка. Акции"
          dropdownTitle="Пруд бобровый"
          checkPrice={checkPrice}
          isCheckedPrice={isCheckedPrice}
          checkCard={checkCard}
          isChecked={isChecked}
          buttonTitle="Применить"
          openPicker={openPicker}
          showPicker={showPicker}
          setShowPicker={setShowPicker}
          pickerId={pickerId}
          pickerDate={pickerDate}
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
