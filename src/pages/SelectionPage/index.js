import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getSectors } from '../../actions/sector/thunks';
import { DatePicker, ModalPrice, RoundedButton, SectorModal } from '../../components';
import { Icon } from '../../components/Icon';
import { Modal, useModal } from '../../components/portals';
import {
  interestData,
  period,
  periodData,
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
    timeStart: '07:00',
    timeEnd: '09:00',
    fishingDiscountTimeStart: '07:00',
    fishingDiscountTimeEnd: '09:00',
    fishingActionTimeStart: '07:00',
    fishingActionTimeEnd: '09:00',

    fishingDiscountPeriodStartFirstNumber: '',
    fishingDiscountPeriodStartSecondNumber: '',
    fishingDiscountPeriodStartThirdNumber: '',

    fishingDiscountPeriodEndFirstNumber: '',
    fishingDiscountPeriodEndSecondNumber: '',
    fishingDiscountPeriodEndThirdNumber: '',

    fishingActionPeriodStartFirstNumber: '1',
    fishingActionPeriodStartSecondNumber: '0',
    fishingActionPeriodStartThirdNumber: '0',

    fishingActionPeriodEndFirstNumber: '1',
    fishingActionPeriodEndSecondNumber: '0',
    fishingActionPeriodEndThirdNumber: '0',

    restPriceTimeStart: '07:00',
    restPriceTimeEnd: '09:00',
    restDiscountTimeStart: '07:00',
    restDiscountTimeEnd: '09:00',
    restActionTimeStart: '07:00',
    restActionTimeEnd: '09:00',

    restDiscountPeriodStartFirstNumber: '',
    restDiscountPeriodStartSecondNumber: '',
    restDiscountPeriodStartThirdNumber: '',

    restDiscountPeriodEndFirstNumber: '',
    restDiscountPeriodEndSecondNumber: '',
    restDiscountPeriodEndThirdNumber: '',

    restActionPeriodStartFirstNumber: '',
    restActionPeriodStartSecondNumber: '',
    restActionPeriodStartThirdNumber: '',

    restActionPeriodEndFirstNumber: '',
    restActionPeriodEndSecondNumber: '',
    restActionPeriodEndThirdNumber: '',

    servicesPriceTimeStart: '07:00',
    servicesPriceTimeEnd: '09:00',
    servicesDiscountTimeStart: '07:00',
    servicesDiscountTimeEnd: '09:00',
    servicesActionTimeStart: '07:00',
    servicesActionTimeEnd: '09:00',

    servicesDiscountPeriodStartFirstNumber: '',
    servicesDiscountPeriodStartSecondNumber: '',
    servicesDiscountPeriodStartThirdNumber: '',

    servicesDiscountPeriodEndFirstNumber: '',
    servicesDiscountPeriodEndSecondNumber: '',
    servicesDiscountPeriodEndThirdNumber: '',

    servicesActionPeriodStartFirstNumber: '',
    servicesActionPeriodStartSecondNumber: '',
    servicesActionPeriodStartThirdNumber: '',

    servicesActionPeriodEndFirstNumber: '',
    servicesActionPeriodEndSecondNumber: '',
    servicesActionPeriodEndThirdNumber: '',
    //    три параметра для цены
    freeFirstNumber: '1',
    freeSecondNumber: '0',
    freeThirdNumber: '0',
    discountFree: '10%',
    //    три параметра для цены
    noLimitFirstNumber: '1',
    noLimitSecondNumber: '0',
    noLimitThirdNumber: '0',
    discountNoLimit: '12%',
    //    три параметра для цены
    limitFirstNumber: '1',
    limitSecondNumber: '0',
    limitThirdNumber: '0',
    discountLimit: '13%',
    //    три параметра для цены
    assistantFirstNumber: '1',
    assistantSecondNumber: '0',
    assistantThirdNumber: '0',
    discountAssistant: '14%',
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
    discountAshore: '14%',
    ashoreWeekendExtraCharge: '20%',
    //    три параметра для цены
    ashoreCheckoutPenaltyFirstNumber: '1',
    ashoreCheckoutPenaltySecondNumber: '0',
    ashoreCheckoutPenaltyThirdNumber: '0',
    ashoreСheckoutTimeLimit: '3 часа',

    //    три параметра для цены
    rentPriceFirstNumber: '1',
    rentPriceSecondNumber: '0',
    rentPriceThirdNumber: '0',
    //    три параметра для цены
    depositFirstNumber: '1',
    depositSecondNumber: '1',
    depositThirdNumber: '0',
    //    три параметра для цены
    damageFirstNumber: '2',
    damageSecondNumber: '1',
    damageThirdNumber: '0',
  });

  const drumData = [
    {
      pickerId: 0,
      title: 'Начало периода',
      data: createObjectDram(['timeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
    },
    {
      pickerId: 1,
      title: 'Конец периода',
      data: createObjectDram(['timeEnd'], periodEndData?.periodEnd),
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
    {
      pickerId: 12,
      title: 'Период',
      data: createObjectDram(['ashoreСheckoutTimeLimit'], period?.period),
      pickerValue: pickerDate,
      key: '',
    },

    {
      pickerId: 13,
      title: 'Стоимость аренды',
      data: createObjectDram(
        ['rentPriceFirstNumber', 'rentPriceSecondNumber', 'rentPriceThirdNumber'],
        priceData?.freeFirstNumber,
        priceData?.freeSecondNumber,
        priceData?.freeThirdNumber,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 14,
      title: 'Стоимость залога',
      data: createObjectDram(
        ['depositFirstNumber', 'depositSecondNumber', 'depositThirdNumber'],
        priceData?.freeFirstNumber,
        priceData?.freeSecondNumber,
        priceData?.freeThirdNumber,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 15,
      title: 'Штраф за порчу',
      data: createObjectDram(
        ['damageFirstNumber', 'damageSecondNumber', 'damageThirdNumber'],
        priceData?.freeFirstNumber,
        priceData?.freeSecondNumber,
        priceData?.freeThirdNumber,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 16,
      title: 'Поймал - отпусти',
      data: createObjectDram(['discountFree'], interestData?.interest),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 17,
      title: 'Без нормы вылова',
      data: createObjectDram(['discountNoLimit'], interestData?.interest),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 18,
      title: 'С нормой вылова',
      data: createObjectDram(['discountLimit'], interestData?.interest),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 19,
      title: 'Помощник (1 чел.)',
      data: createObjectDram(['discountAssistant'], interestData?.interest),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 20,
      title: 'Стоимость аренды',
      data: createObjectDram(['discountAshore'], interestData?.interest),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 21,
      title: 'Начало периода',
      data: createObjectDram(['fishingDiscountTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 22,
      title: 'Конец периода',
      data: createObjectDram(['fishingDiscountTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 23,
      title: 'Начало периода',
      data: createObjectDram(['fishingActionTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 24,
      title: 'Конец периода',
      data: createObjectDram(['fishingActionTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 25,
      title: 'Начало периода',
      data: createObjectDram(['restPriceTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 26,
      title: 'Конец периода',
      data: createObjectDram(['restPriceTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 27,
      title: 'Начало периода',
      data: createObjectDram(['restDiscountTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 28,
      title: 'Конец периода',
      data: createObjectDram(['restDiscountTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 29,
      title: 'Начало периода',
      data: createObjectDram(['restActionTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 30,
      title: 'Конец периода',
      data: createObjectDram(['restActionTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 31,
      title: 'Начало периода',
      data: createObjectDram(['servicesPriceTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 32,
      title: 'Конец периода',
      data: createObjectDram(['servicesPriceTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 33,
      title: 'Начало периода',
      data: createObjectDram(['servicesDiscountTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 34,
      title: 'Конец периода',
      data: createObjectDram(['servicesDiscountTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 35,
      title: 'Начало периода',
      data: createObjectDram(['servicesActionTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 36,
      title: 'Конец периода',
      data: createObjectDram(['servicesActionTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 37,
      title: 'Дата',
      data: createObjectDram(
        [
          'fishingDiscountPeriodStartFirstNumber',
          'fishingDiscountPeriodStartSecondNumber',
          'fishingDiscountPeriodStartThirdNumber',
        ],
        periodData?.day,
        periodData?.month,
        periodData?.year,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 38,
      title: 'Дата',
      data: createObjectDram(
        [
          'fishingDiscountPeriodEndFirstNumber',
          'fishingDiscountPeriodEndSecondNumber',
          'fishingDiscountPeriodEndThirdNumber',
        ],
        periodData?.day,
        periodData?.month,
        periodData?.year,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 39,
      title: 'Дата',
      data: createObjectDram(
        [
          'fishingActionPeriodStartFirstNumber',
          'fishingActionPeriodStartSecondNumber',
          'fishingActionPeriodStartThirdNumber',
        ],
        periodData?.day,
        periodData?.month,
        periodData?.year,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 40,
      title: 'Дата',
      data: createObjectDram(
        [
          'fishingActionPeriodEndFirstNumber',
          'fishingActionPeriodEndSecondNumber',
          'fishingActionPeriodEndThirdNumber',
        ],
        periodData?.day,
        periodData?.month,
        periodData?.year,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 41,
      title: 'Дата',
      data: createObjectDram(
        [
          'restDiscountPeriodStartFirstNumber',
          'restDiscountPeriodStartSecondNumber',
          'restDiscountPeriodStartThirdNumber',
        ],
        periodData?.day,
        periodData?.month,
        periodData?.year,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 42,
      title: 'Дата',
      data: createObjectDram(
        [
          'restDiscountPeriodEndFirstNumber',
          'restDiscountPeriodEndSecondNumber',
          'restDiscountPeriodEndThirdNumber',
        ],
        periodData?.day,
        periodData?.month,
        periodData?.year,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 43,
      title: 'Дата',
      data: createObjectDram(
        [
          'restActionPeriodStartFirstNumber',
          'restActionPeriodStartSecondNumber',
          'restActionPeriodStartThirdNumber',
        ],
        periodData?.day,
        periodData?.month,
        periodData?.year,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 44,
      title: 'Дата',
      data: createObjectDram(
        [
          'restActionPeriodEndFirstNumber',
          'restActionPeriodEndSecondNumber',
          'restActionPeriodEndThirdNumber',
        ],
        periodData?.day,
        periodData?.month,
        periodData?.year,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 45,
      title: 'Дата',
      data: createObjectDram(
        [
          'servicesDiscountPeriodStartFirstNumber',
          'servicesDiscountPeriodStartSecondNumber',
          'servicesDiscountPeriodStartThirdNumber',
        ],
        periodData?.day,
        periodData?.month,
        periodData?.year,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 46,
      title: 'Дата',
      data: createObjectDram(
        [
          'servicesDiscountPeriodEndFirstNumber',
          'servicesDiscountPeriodEndSecondNumber',
          'servicesDiscountPeriodEndThirdNumber',
        ],
        periodData?.day,
        periodData?.month,
        periodData?.year,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 47,
      title: 'Дата',
      data: createObjectDram(
        [
          'servicesActionPeriodStartFirstNumber',
          'servicesActionPeriodStartSecondNumber',
          'servicesActionPeriodStartThirdNumber',
        ],
        periodData?.day,
        periodData?.month,
        periodData?.year,
      ),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 48,
      title: 'Дата',
      data: createObjectDram(
        [
          'servicesActionPeriodEndFirstNumber',
          'servicesActionPeriodEndSecondNumber',
          'servicesActionPeriodEndThirdNumber',
        ],
        periodData?.day,
        periodData?.month,
        periodData?.year,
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
        timeStart: value?.timeStart,
      });
    } else if (pickerId === 1) {
      setPickerDate({
        ...pickerDate,
        timeEnd: value?.timeEnd,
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
    } else if (pickerId === 12) {
      setPickerDate({
        ...pickerDate,
        ashoreСheckoutTimeLimit: value?.ashoreСheckoutTimeLimit,
      });
    } else if (pickerId === 13) {
      setPickerDate({
        ...pickerDate,
        rentPriceFirstNumber: value?.rentPriceFirstNumber,
        rentPriceSecondNumber: value?.rentPriceSecondNumber,
        rentPriceThirdNumber: value?.rentPriceThirdNumber,
      });
    } else if (pickerId === 14) {
      setPickerDate({
        ...pickerDate,
        depositFirstNumber: value?.depositFirstNumber,
        depositSecondNumber: value?.depositSecondNumber,
        depositThirdNumber: value?.depositThirdNumber,
      });
    } else if (pickerId === 15) {
      setPickerDate({
        ...pickerDate,
        damageFirstNumber: value?.damageFirstNumber,
        damageSecondNumber: value?.damageSecondNumber,
        damageThirdNumber: value?.damageThirdNumber,
      });
    } else if (pickerId === 16) {
      setPickerDate({
        ...pickerDate,
        discountFree: value?.discountFree,
      });
    } else if (pickerId === 17) {
      setPickerDate({
        ...pickerDate,
        discountNoLimit: value?.discountNoLimit,
      });
    } else if (pickerId === 18) {
      setPickerDate({
        ...pickerDate,
        discountLimit: value?.discountLimit,
      });
    } else if (pickerId === 19) {
      setPickerDate({
        ...pickerDate,
        discountAssistant: value?.discountAssistant,
      });
    } else if (pickerId === 20) {
      setPickerDate({
        ...pickerDate,
        discountAshore: value?.discountAshore,
      });
    } else if (pickerId === 21) {
      setPickerDate({
        ...pickerDate,
        fishingDiscountTimeStart: value?.fishingDiscountTimeStart,
      });
    } else if (pickerId === 22) {
      setPickerDate({
        ...pickerDate,
        fishingDiscountTimeEnd: value?.fishingDiscountTimeEnd,
      });
    } else if (pickerId === 23) {
      setPickerDate({
        ...pickerDate,
        fishingActionTimeStart: value?.fishingActionTimeStart,
      });
    } else if (pickerId === 24) {
      setPickerDate({
        ...pickerDate,
        fishingActionTimeEnd: value?.fishingActionTimeEnd,
      });
    } else if (pickerId === 25) {
      setPickerDate({
        ...pickerDate,
        restPriceTimeStart: value?.restPriceTimeStart,
      });
    } else if (pickerId === 26) {
      setPickerDate({
        ...pickerDate,
        restPriceTimeEnd: value?.restPriceTimeEnd,
      });
    } else if (pickerId === 27) {
      setPickerDate({
        ...pickerDate,
        restDiscountTimeStart: value?.restDiscountTimeStart,
      });
    } else if (pickerId === 28) {
      setPickerDate({
        ...pickerDate,
        restDiscountTimeEnd: value?.restDiscountTimeEnd,
      });
    } else if (pickerId === 29) {
      setPickerDate({
        ...pickerDate,
        restActionTimeStart: value?.restActionTimeStart,
      });
    } else if (pickerId === 30) {
      setPickerDate({
        ...pickerDate,
        restActionTimeEnd: value?.restActionTimeEnd,
      });
    } else if (pickerId === 31) {
      setPickerDate({
        ...pickerDate,
        servicesPriceTimeStart: value?.servicesPriceTimeStart,
      });
    } else if (pickerId === 32) {
      setPickerDate({
        ...pickerDate,
        servicesPriceTimeEnd: value?.servicesPriceTimeEnd,
      });
    } else if (pickerId === 33) {
      setPickerDate({
        ...pickerDate,
        servicesDiscountTimeStart: value?.servicesDiscountTimeStart,
      });
    } else if (pickerId === 34) {
      setPickerDate({
        ...pickerDate,
        servicesDiscountTimeEnd: value?.servicesDiscountTimeEnd,
      });
    } else if (pickerId === 35) {
      setPickerDate({
        ...pickerDate,
        servicesActionTimeStart: value?.servicesActionTimeStart,
      });
    } else if (pickerId === 36) {
      setPickerDate({
        ...pickerDate,
        servicesActionTimeEnd: value?.servicesActionTimeEnd,
      });
    } else if (pickerId === 37) {
      setPickerDate({
        ...pickerDate,
        fishingDiscountPeriodStartFirstNumber: value?.fishingDiscountPeriodStartFirstNumber,
        fishingDiscountPeriodStartSecondNumber: value?.fishingDiscountPeriodStartSecondNumber,
        fishingDiscountPeriodStartThirdNumber: value?.fishingDiscountPeriodStartThirdNumber,
      });
    } else if (pickerId === 38) {
      setPickerDate({
        ...pickerDate,
        fishingDiscountPeriodEndFirstNumber: value?.fishingDiscountPeriodEndFirstNumber,
        fishingDiscountPeriodEndSecondNumber: value?.fishingDiscountPeriodEndSecondNumber,
        fishingDiscountPeriodEndThirdNumber: value?.fishingDiscountPeriodEndThirdNumber,
      });
    } else if (pickerId === 39) {
      setPickerDate({
        ...pickerDate,
        fishingActionPeriodStartFirstNumber: value?.fishingActionPeriodStartFirstNumber,
        fishingActionPeriodStartSecondNumber: value?.fishingActionPeriodStartSecondNumber,
        fishingActionPeriodStartThirdNumber: value?.fishingActionPeriodStartThirdNumber,
      });
    } else if (pickerId === 40) {
      setPickerDate({
        ...pickerDate,
        fishingActionPeriodEndFirstNumber: value?.fishingActionPeriodEndFirstNumber,
        fishingActionPeriodEndSecondNumber: value?.fishingActionPeriodEndSecondNumber,
        fishingActionPeriodEndThirdNumber: value?.fishingActionPeriodEndThirdNumber,
      });
    } else if (pickerId === 41) {
      setPickerDate({
        ...pickerDate,
        restDiscountPeriodStartFirstNumber: value?.restDiscountPeriodStartFirstNumber,
        restDiscountPeriodStartSecondNumber: value?.restDiscountPeriodStartSecondNumber,
        restDiscountPeriodStartThirdNumber: value?.restDiscountPeriodStartThirdNumber,
      });
    } else if (pickerId === 42) {
      setPickerDate({
        ...pickerDate,
        restDiscountPeriodEndFirstNumber: value?.restDiscountPeriodEndFirstNumber,
        restDiscountPeriodEndSecondNumber: value?.restDiscountPeriodEndSecondNumber,
        restDiscountPeriodEndThirdNumber: value?.restDiscountPeriodEndThirdNumber,
      });
    } else if (pickerId === 43) {
      setPickerDate({
        ...pickerDate,
        restActionPeriodStartFirstNumber: value?.restActionPeriodStartFirstNumber,
        restActionPeriodStartSecondNumber: value?.restActionPeriodStartSecondNumber,
        restActionPeriodStartThirdNumber: value?.restActionPeriodStartThirdNumber,
      });
    } else if (pickerId === 44) {
      setPickerDate({
        ...pickerDate,
        restActionPeriodEndFirstNumber: value?.restActionPeriodEndFirstNumber,
        restActionPeriodEndSecondNumber: value?.restActionPeriodEndSecondNumber,
        restActionPeriodEndThirdNumber: value?.restActionPeriodEndThirdNumber,
      });
    } else if (pickerId === 45) {
      setPickerDate({
        ...pickerDate,
        servicesDiscountPeriodStartFirstNumber: value?.servicesDiscountPeriodStartFirstNumber,
        servicesDiscountPeriodStartSecondNumber: value?.servicesDiscountPeriodStartSecondNumber,
        servicesDiscountPeriodStartThirdNumber: value?.servicesDiscountPeriodStartThirdNumber,
      });
    } else if (pickerId === 46) {
      setPickerDate({
        ...pickerDate,
        servicesDiscountPeriodEndFirstNumber: value?.servicesDiscountPeriodEndFirstNumber,
        servicesDiscountPeriodEndSecondNumber: value?.servicesDiscountPeriodEndSecondNumber,
        servicesDiscountPeriodEndThirdNumber: value?.servicesDiscountPeriodEndThirdNumber,
      });
    } else if (pickerId === 47) {
      setPickerDate({
        ...pickerDate,
        servicesActionPeriodStartFirstNumber: value?.servicesActionPeriodStartFirstNumber,
        servicesActionPeriodStartSecondNumber: value?.servicesActionPeriodStartSecondNumber,
        servicesActionPeriodStartThirdNumber: value?.servicesActionPeriodStartThirdNumber,
      });
    } else if (pickerId === 48) {
      setPickerDate({
        ...pickerDate,
        servicesActionPeriodEndFirstNumber: value?.servicesActionPeriodEndFirstNumber,
        servicesActionPeriodEndSecondNumber: value?.servicesActionPeriodEndSecondNumber,
        servicesActionPeriodEndThirdNumber: value?.servicesActionPeriodEndThirdNumber,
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
