import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getSectors } from '../../actions/sector/thunks';
import { DatePicker, ModalPrice, RoundedButton, SectorModal } from '../../components';
import { Icon } from '../../components/Icon';
import { Modal, useModal } from '../../components/portals';
import {
  interestData,
  period,
  periodEndData,
  priceData,
} from '../../constants/Component/date-picker';
import { sectorModal } from '../../constants/Component/sector-modal';
import { createObjectDram } from '../../constants/Function';
import { px } from '../../constants/Px';
import { sectorsSelector } from '../../selectors/sector';
import { TypesIcon } from '../../types/TypesIcon';

export const SelectionPage = () => {
  const dispatch = useDispatch();
  // it is data for SectorModal
  const sectors = useSelector(sectorsSelector);
  // modalId = 0
  const { isOpen: price, openModal: openPrice, closeModal: closePrice } = useModal();
  // modalId = 1
  const { isOpen: dram, closeModal: closeDram, setIsOpen: setDram } = useModal();

  const [pickerId, setPickerId] = useState(0);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedOption, setSelectedOption] = useState('day');
  const [type, setType] = useState('fishing');
  const [priceDiscountAction, setPriceDiscountAction] = useState('price');

  const [pickerDate, setPickerDate] = useState({
    periodStart: '07:00',
    periodEnd: '09:00',
    //    три параметра для цены
    freeFirstNumber: '1',
    freeSecondNumber: '0',
    freeThirdNumber: '0',
    //    три параметра для цены
    noLimitFirstNumber: '1',
    noLimitSecondNumber: '0',
    noLimitThirdNumber: '0',
    //    три параметра для цены
    limitFirstNumber: '1',
    limitSecondNumber: '0',
    limitThirdNumber: '0',
    //    три параметра для цены
    assistantFirstNumber: '1',
    assistantSecondNumber: '0',
    assistantThirdNumber: '0',

    weekendExtraCharge: '20%',
    //    три параметра для цены
    checkoutPenaltyFirstNumber: '1',
    checkoutPenaltySecondNumber: '0',
    checkoutPenaltyThirdNumber: '0',

    checkoutTimeLimit: '2 часа',
    //    три параметра для цены
    ashoreCostFirstNumber: '1',
    ashoreCostSecondNumber: '1',
    ashoreCostThirdNumber: '1',
    ashoreWeekendExtraCharge: '20%',
    //    три параметра для цены
    ashoreCheckoutPenaltyFirstNumber: '1',
    ashoreCheckoutPenaltySecondNumber: '0',
    ashoreCheckoutPenaltyThirdNumber: '0',

    objectCheckoutPenalty: '0',
    objectCheckoutTimeLimit: 0,
  });

  const drumData = [
    {
      pickerId: 0,
      title: 'Начало периода',
      data: createObjectDram(['periodStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
    },
    {
      pickerId: 1,
      title: 'Конец периода',
      data: createObjectDram(['periodEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
    },
    {
      pickerId: 2,
      title: 'Поймал - отпусти',
      data: createObjectDram(
        ['freeFirstNumber', 'freeSecondNumber', 'freeThirdNumber'],
        priceData?.freeFirstNumber,
        priceData?.freeSecondNumber,
        priceData?.freeThirdNumber,
      ),
      pickerValue: pickerDate,
      key: 'free',
    },
    {
      pickerId: 3,
      title: 'Без нормы вылова',
      data: createObjectDram(
        ['noLimitFirstNumber', 'noLimitSecondNumber', 'noLimitThirdNumber'],
        priceData?.freeFirstNumber,
        priceData?.freeSecondNumber,
        priceData?.freeThirdNumber,
      ),
      pickerValue: pickerDate,
      key: 'noLimit',
    },
    {
      pickerId: 4,
      title: 'С нормой вылова',
      data: createObjectDram(
        ['limitFirstNumber', 'limitSecondNumber', 'limitThirdNumber'],
        priceData?.freeFirstNumber,
        priceData?.freeSecondNumber,
        priceData?.freeThirdNumber,
      ),
      pickerValue: pickerDate,
      key: 'limit',
    },
    {
      pickerId: 5,
      title: 'Помощник (1 чел.)',
      data: createObjectDram(
        ['assistantFirstNumber', 'assistantSecondNumber', 'assistantThirdNumber'],
        priceData?.freeFirstNumber,
        priceData?.freeSecondNumber,
        priceData?.freeThirdNumber,
      ),
      key: 'assistant',
    },
    {
      pickerId: 6,
      title: 'Наценка на выходные',
      data: createObjectDram(['weekendExtraCharge'], interestData?.interest),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 7,
      title: 'Штраф за поздний выезд (1 час)',
      data: createObjectDram(
        ['checkoutPenaltyFirstNumber', 'checkoutPenaltySecondNumber', 'checkoutPenaltyThirdNumber'],
        priceData?.freeFirstNumber,
        priceData?.freeSecondNumber,
        priceData?.freeThirdNumber,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 8,
      title: 'Период',
      data: createObjectDram(['checkoutTimeLimit'], period?.period),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 9,
      title: 'Стоимость аренды',
      data: createObjectDram(
        ['ashoreCostFirstNumber', 'ashoreCostSecondNumber', 'ashoreCostThirdNumber'],
        priceData?.freeFirstNumber,
        priceData?.freeSecondNumber,
        priceData?.freeThirdNumber,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 10,
      title: 'Наценка на выходные',
      data: createObjectDram(['ashoreWeekendExtraCharge'], interestData?.interest),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 11,
      title: 'Штраф за поздний выезд (1 час)',
      data: createObjectDram(
        [
          'ashoreCheckoutPenaltyFirstNumber',
          'ashoreCheckoutPenaltySecondNumber',
          'ashoreCheckoutPenaltyThirdNumber',
        ],
        priceData?.freeFirstNumber,
        priceData?.freeSecondNumber,
        priceData?.freeThirdNumber,
      ),
      pickerValue: pickerDate,
      key: '',
    },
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
        freeFirstNumber: value?.freeFirstNumber,
        freeSecondNumber: value?.freeSecondNumber,
        freeThirdNumber: value?.freeThirdNumber,
      });
    } else if (pickerId === 3) {
      setPickerDate({
        ...pickerDate,
        noLimitFirstNumber: value?.noLimitFirstNumber,
        noLimitSecondNumber: value?.noLimitSecondNumber,
        noLimitThirdNumber: value?.noLimitThirdNumber,
      });
    } else if (pickerId === 4) {
      setPickerDate({
        ...pickerDate,
        limitFirstNumber: value?.limitFirstNumber,
        limitSecondNumber: value?.limitSecondNumber,
        limitThirdNumber: value?.limitThirdNumber,
      });
    } else if (pickerId === 5) {
      setPickerDate({
        ...pickerDate,
        assistantFirstNumber: value?.assistantFirstNumber,
        assistantSecondNumber: value?.assistantSecondNumber,
        assistantThirdNumber: value?.assistantThirdNumber,
      });
    } else if (pickerId === 6) {
      setPickerDate({
        ...pickerDate,
        weekendExtraCharge: value?.weekendExtraCharge,
      });
    } else if (pickerId === 7) {
      setPickerDate({
        ...pickerDate,
        checkoutPenaltyFirstNumber: value?.checkoutPenaltyFirstNumber,
        checkoutPenaltySecondNumber: value?.checkoutPenaltySecondNumber,
        checkoutPenaltyThirdNumber: value?.checkoutPenaltyThirdNumber,
      });
    } else if (pickerId === 8) {
      setPickerDate({
        ...pickerDate,
        checkoutTimeLimit: value?.checkoutTimeLimit,
      });
    } else if (pickerId === 9) {
      setPickerDate({
        ...pickerDate,
        ashoreCostFirstNumber: value?.ashoreCostFirstNumber,
        ashoreCostSecondNumber: value?.ashoreCostSecondNumber,
        ashoreCostThirdNumber: value?.ashoreCostThirdNumber,
      });
    } else if (pickerId === 10) {
      setPickerDate({
        ...pickerDate,
        ashoreWeekendExtraCharge: value?.ashoreWeekendExtraCharge,
      });
    } else if (pickerId === 11) {
      setPickerDate({
        ...pickerDate,
        ashoreCheckoutPenaltyFirstNumber: value?.ashoreCheckoutPenaltyFirstNumber,
        ashoreCheckoutPenaltySecondNumber: value?.ashoreCheckoutPenaltySecondNumber,
        ashoreCheckoutPenaltyThirdNumber: value?.ashoreCheckoutPenaltyThirdNumber,
      });
    }
  };

  const handleOptionChange = event => setSelectedOption(event.target.value);
  const handleTypeChange = event => setType(event.target.value);
  const handlePriceDiscountActionChange = value => setPriceDiscountAction(value);

  const handleComponentClick = id => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(item => item !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const openPicker = value => {
    setPickerId(value);
    setDram(true);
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
        isLine
        modalId={1}
        singleItem
        title={drumData?.[pickerId]?.title}
        show={dram}
        setShow={setDram}
        data={drumData?.[pickerId]?.data}
        setPickerValue={onchangeValue}
        pickerValue={pickerDate}
        buttonTitle="Применить"
      />

      <Modal title="Цена. Скидка. Акции" key={0} isOpen={price} onClose={closePrice}>
        <ModalPrice
          modalId={0}
          dropdownTitle="Пруд бобровый"
          type={type}
          handleTypeChange={handleTypeChange}
          priceDiscountAction={priceDiscountAction}
          handlePriceDiscountActionChange={handlePriceDiscountActionChange}
          buttonTitle="Создать новую группу"
          pickerDate={pickerDate}
          openPicker={openPicker}
          selectedOption={selectedOption}
          handleOptionChange={handleOptionChange}
          drumData={drumData}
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
