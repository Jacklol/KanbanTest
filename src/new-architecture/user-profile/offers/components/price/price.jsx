/* eslint-disable sonarjs/no-duplicate-string */
import React, { useState, useEffect, useMemo } from 'react';

// TODO: move to new arch (everything) and alias
import { Checkbox, ObjectPriceDiscountAction } from '../../../../../components';
import { Button, Dropdown, Icon, Picker, RoundedButton } from '../../../../shared';
import { TypesIcon } from '../../../../../types/TypesIcon';
import { px } from '../../../../utils';
import { useDispatch } from 'react-redux';
import { sectionUpdate } from '../../../../../actions/section/thunks/section-update';
import { SectorModal } from '../../../../../components';
import { sectorModal } from '../../../../../constants/Component/sector-modal';
import { selectionsDate } from '../../../../../constants/Component';
import { useUserProfile } from '../../../hooks';
import { GroupModal } from '../access/components';
import { PriceGroup } from './components';

export const Price = () => {
  const dispatch = useDispatch();
  const date = new Date();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();
  const [showGroupPicker, setShowGroupPicker] = useState(false);
  const [showGroupModal, setShowGroupModal] = useState(false);
  // it is data for SectorModal
  // const sectors = useSelector(sectorsSelector);
  // modalId = 0
  // const { isOpen: price, openModal: openPrice, closeModal: closePrice } = useModal();
  // modalId = 1
  // const { isOpen: dram, closeModal: closeDram, setIsOpen: setDram } = useModal();

  const [pickerId, setPickerId] = useState(0);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedOption, setSelectedOption] = useState('day');
  const [type, setType] = useState('fishing');
  const [priceDiscountAction, setPriceDiscountAction] = useState('price');

  const {
    data: { locations, selectedLocationId, selectedSector },
    setData: setUserProfile,
  } = useUserProfile();

  const selectedLocation = useMemo(
    () => locations?.find(location => location.id === selectedLocationId) || locations[0],
    [locations, selectedLocationId],
  );

  const groups = [
    { id: 1, name: 'A' },
    { id: 2, name: 'B' },
    { id: 3, name: 'C' },
    { id: 4, name: 'D' },
    { id: 5, name: 'E' },
    { id: 6, name: 'F' },
  ];

  const [selectedGroupId, setSelectedGroupId] = useState();
  console.log(selectedGroupId);

  const handleOpenGroup = id => {
    setSelectedGroupId(id);
  };

  const handleCloseGroup = () => {
    setSelectedGroupId(null);
  };

  const [pickerDate, setPickerDate] = useState({
    timeStart: '07:00',
    timeEnd: '09:00',
    fishingDiscountTimeStart: '07:00',
    fishingDiscountTimeEnd: '09:00',
    fishingActionTimeStart: '07:00',
    fishingActionTimeEnd: '09:00',
    fishingActionFree: '1%',
    fishingActionNoLimit: '2%',
    fishingActionLimit: '3%',
    fishingActionAssistant: '4%',
    fishingActionAshore: '5%',

    fishingDiscountPeriodStartFirstNumber: `${currentDay}`,
    fishingDiscountPeriodStartSecondNumber: selectionsDate?.month[currentMonth],
    fishingDiscountPeriodStartThirdNumber: `${currentYear}`,

    fishingDiscountPeriodEndFirstNumber: `${currentDay}`,
    fishingDiscountPeriodEndSecondNumber: selectionsDate?.month[currentMonth],
    fishingDiscountPeriodEndThirdNumber: `${currentYear}`,

    fishingActionPeriodStartFirstNumber: `${currentDay}`,
    fishingActionPeriodStartSecondNumber: selectionsDate?.month[currentMonth],
    fishingActionPeriodStartThirdNumber: `${currentYear}`,

    fishingActionPeriodEndFirstNumber: `${currentDay}`,
    fishingActionPeriodEndSecondNumber: selectionsDate?.month[currentMonth],
    fishingActionPeriodEndThirdNumber: `${currentYear}`,

    restPriceTimeStart: '07:00',
    restPriceTimeEnd: '09:00',
    restDiscountTimeStart: '07:00',
    restDiscountTimeEnd: '09:00',
    restActionTimeStart: '07:00',
    restActionTimeEnd: '09:00',

    restDiscountPeriodStartFirstNumber: `${currentDay}`,
    restDiscountPeriodStartSecondNumber: selectionsDate?.month[currentMonth],
    restDiscountPeriodStartThirdNumber: `${currentYear}`,

    restDiscountPeriodEndFirstNumber: `${currentDay}`,
    restDiscountPeriodEndSecondNumber: selectionsDate?.month[currentMonth],
    restDiscountPeriodEndThirdNumber: `${currentYear}`,

    restActionPeriodStartFirstNumber: `${currentDay}`,
    restActionPeriodStartSecondNumber: selectionsDate?.month[currentMonth],
    restActionPeriodStartThirdNumber: `${currentYear}`,

    restActionPeriodEndFirstNumber: `${currentDay}`,
    restActionPeriodEndSecondNumber: selectionsDate?.month[currentMonth],
    restActionPeriodEndThirdNumber: `${currentYear}`,

    restDiscount: '5%',

    servicesPriceTimeStart: '07:00',
    servicesPriceTimeEnd: '09:00',
    servicesDiscountTimeStart: '07:00',
    servicesDiscountTimeEnd: '09:00',
    servicesActionTimeStart: '07:00',
    servicesActionTimeEnd: '09:00',

    servicesDiscountPeriodStartFirstNumber: `${currentDay}`,
    servicesDiscountPeriodStartSecondNumber: selectionsDate?.month[currentMonth],
    servicesDiscountPeriodStartThirdNumber: `${currentYear}`,

    servicesDiscountPeriodEndFirstNumber: `${currentDay}`,
    servicesDiscountPeriodEndSecondNumber: selectionsDate?.month[currentMonth],
    servicesDiscountPeriodEndThirdNumber: `${currentYear}`,

    servicesActionPeriodStartFirstNumber: `${currentDay}`,
    servicesActionPeriodStartSecondNumber: selectionsDate?.month[currentMonth],
    servicesActionPeriodStartThirdNumber: `${currentYear}`,

    servicesActionPeriodEndFirstNumber: `${currentDay}`,
    servicesActionPeriodEndSecondNumber: selectionsDate?.month[currentMonth],
    servicesActionPeriodEndThirdNumber: `${currentYear}`,

    servicesDiscount: '6%',
    //    три параметра для цены
    freeFirstNumber: '0',
    freeSecondNumber: '0',
    freeThirdNumber: '0',
    discountFree: '10%',
    //    три параметра для цены
    noLimitFirstNumber: '0',
    noLimitSecondNumber: '0',
    noLimitThirdNumber: '0',
    discountNoLimit: '12%',
    //    три параметра для цены
    limitFirstNumber: '0',
    limitSecondNumber: '0',
    limitThirdNumber: '0',
    discountLimit: '13%',
    //    три параметра для цены
    assistantFirstNumber: '0',
    assistantSecondNumber: '0',
    assistantThirdNumber: '0',
    discountAssistant: '14%',
    weekendExtraCharge: '20%',
    //    три параметра для цены
    checkoutPenaltyFirstNumber: '0',
    checkoutPenaltySecondNumber: '0',
    checkoutPenaltyThirdNumber: '0',

    checkoutTimeLimit: '2 часа',
    //    три параметра для цены
    ashoreCostFirstNumber: '0',
    ashoreCostSecondNumber: '0',
    ashoreCostThirdNumber: '0',
    discountAshore: '14%',
    ashoreWeekendExtraCharge: '20%',
    //    три параметра для цены
    ashoreCheckoutPenaltyFirstNumber: '0',
    ashoreCheckoutPenaltySecondNumber: '0',
    ashoreCheckoutPenaltyThirdNumber: '0',
    ashoreСheckoutTimeLimit: '3 часа',

    //    три параметра для цены
    rentPriceFirstNumber: '0',
    rentPriceSecondNumber: '0',
    rentPriceThirdNumber: '0',
    //    три параметра для цены
    depositFirstNumber: '0',
    depositSecondNumber: '0',
    depositThirdNumber: '0',
    //    три параметра для цены
    damageFirstNumber: '0',
    damageSecondNumber: '0',
    damageThirdNumber: '0',
  });

  const handlePriceDiscountActionChange = value => setPriceDiscountAction(value);

  /* const drumData = [
    {
      pickerId: 0,
      title: startPeriod,
      data: createObjectDram(['timeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
    },
    {
      pickerId: 1,
      title: endPeriod,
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
      title: cost,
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
      title: startPeriod,
      data: createObjectDram(['fishingDiscountTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 22,
      title: endPeriod,
      data: createObjectDram(['fishingDiscountTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 23,
      title: startPeriod,
      data: createObjectDram(['fishingActionTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 24,
      title: endPeriod,
      data: createObjectDram(['fishingActionTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 25,
      title: startPeriod,
      data: createObjectDram(['restPriceTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 26,
      title: endPeriod,
      data: createObjectDram(['restPriceTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 27,
      title: startPeriod,
      data: createObjectDram(['restDiscountTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 28,
      title: endPeriod,
      data: createObjectDram(['restDiscountTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 29,
      title: startPeriod,
      data: createObjectDram(['restActionTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 30,
      title: endPeriod,
      data: createObjectDram(['restActionTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 31,
      title: startPeriod,
      data: createObjectDram(['servicesPriceTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 32,
      title: endPeriod,
      data: createObjectDram(['servicesPriceTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 33,
      title: startPeriod,
      data: createObjectDram(['servicesDiscountTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 34,
      title: endPeriod,
      data: createObjectDram(['servicesDiscountTimeEnd'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 35,
      title: startPeriod,
      data: createObjectDram(['servicesActionTimeStart'], periodEndData?.periodEnd),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 36,
      title: endPeriod,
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
    {
      pickerId: 49,
      title: 'Стоимость аренды',
      data: createObjectDram(['restDiscount'], interestData?.interest),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 50,
      title: 'Стоимость аренды',
      data: createObjectDram(['servicesDiscount'], interestData?.interest),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 51,
      title: 'Поймал - отпусти',
      data: createObjectDram(['fishingActionFree'], interestData?.interest),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 52,
      title: 'Без нормы вылова',
      data: createObjectDram(['fishingActionNoLimit'], interestData?.interest),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 53,
      title: 'С нормой вылова',
      data: createObjectDram(['fishingActionLimit'], interestData?.interest),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 54,
      title: 'Помощник (1 чел.)',
      data: createObjectDram(['fishingActionAssistant'], interestData?.interest),
      pickerValue: pickerDate,
      key: '',
    },
    {
      pickerId: 55,
      title: 'Помощник (1 чел.)',
      data: createObjectDram(['fishingActionAshore'], interestData?.interest),
      pickerValue: pickerDate,
      key: '',
    },
  ]; */

  // eslint-disable-next-line sonarjs/cognitive-complexity
  /* const onchangeValue = value => {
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
    } else if (pickerId === 49) {
      setPickerDate({
        ...pickerDate,
        restDiscount: value?.restDiscount,
      });
    } else if (pickerId === 50) {
      setPickerDate({
        ...pickerDate,
        servicesDiscount: value?.servicesDiscount,
      });
    } else if (pickerId === 51) {
      setPickerDate({
        ...pickerDate,
        fishingActionFree: value?.fishingActionFree,
      });
    } else if (pickerId === 52) {
      setPickerDate({
        ...pickerDate,
        fishingActionNoLimit: value?.fishingActionNoLimit,
      });
    } else if (pickerId === 53) {
      setPickerDate({
        ...pickerDate,
        fishingActionLimit: value?.fishingActionLimit,
      });
    }

    // fishingActionFree: '1%',
    // fishingActionNoLimit: '2%',
    // fishingActionLimit: '3%',
    // fishingActionAssistant: '4%',
    // fishingActionAshore: '5%',
  }; */

  /* const handleOptionChange = event => setSelectedOption(event.target.value);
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
  }; */

  /* useEffect(() => {
    dispatch(getSectors({ id: 1 }));
  }, []); */

  return (
    <div style={{ overflowY: 'auto', height: '100%', paddingBottom: px(30) }}>
      <p
        className="text-center"
        style={{
          paddingTop: px(5),
          marginBottom: px(22),
        }}
      >
        Цена. Скидка. Акции
      </p>
      <div className="container flex justify-between" style={{ marginBottom: px(20) }}>
        <div
          style={{
            width: px(90),
            height: px(222),
            border: '1px solid black',
            borderRadius: px(15),
            backgroundColor: '#082341',
            paddingTop: px(20),
            paddingBottom: px(10),
            textAlign: 'center',
          }}
        >
          <div
            style={{
              paddingRight: px(19.9),
              paddingLeft: px(19.9),
              height: px(43),
              marginBottom: px(12),
            }}
          >
            <Icon
              type={TypesIcon.BIGFISH}
              viewBox="0 0 50.226 22.966"
              width={px(50.226)}
              height={px(22.966)}
            />
          </div>
          <p style={{ fontSize: px(10), lineHeight: px(14), color: 'white' }}>МОСТИК</p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
              marginTop: px(-1),
            }}
          >
            НАВЕС
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
              marginTop: px(-1),
            }}
          >
            ДОМИК
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
              marginTop: px(-1),
            }}
          >
            FREE ZONE
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
              marginTop: px(-1),
            }}
          >
            ...
          </p>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              color: 'white',
              marginTop: px(10),
              marginBottom: px(10),
            }}
          >
            РЫБАЛКА
          </p>
          <div style={{ display: 'inline-block', paddingLeft: px(10) }}>
            <Checkbox checked={type === 'FISHING'} onChange={() => setType('FISHING')} />
          </div>
        </div>

        <div
          style={{
            width: px(90),
            height: px(222),
            border: '1px solid black',
            borderRadius: px(15),
            backgroundColor: '#082341',
            paddingTop: px(20),
            paddingBottom: px(10),
            textAlign: 'center',
          }}
        >
          <div
            style={{
              paddingRight: px(36),
              paddingLeft: px(36),
              height: px(43),
              marginBottom: px(12),
            }}
          >
            <Icon
              type={TypesIcon.RELAX}
              viewBox="0 0 17.987 42.916"
              width={px(17.987)}
              height={px(42.916)}
            />
          </div>
          <p style={{ fontSize: px(10), lineHeight: px(14), color: 'white' }}>ОТЕЛЬ</p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
              marginTop: px(-1),
            }}
          >
            КОТТЕДЖ
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
              marginTop: px(-1),
            }}
          >
            БЕСЕДКА
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
              marginTop: px(-1),
            }}
          >
            БАНЯ, САУНА
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
              marginTop: px(-1),
            }}
          >
            ...
          </p>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              color: 'white',
              marginTop: px(10),
              marginBottom: px(10),
            }}
          >
            ОТДЫХ
          </p>
          <div style={{ display: 'inline-block', paddingLeft: px(10) }}>
            <Checkbox checked={type === 'RELAX'} onChange={() => setType('RELAX')} />
          </div>
        </div>

        <div
          style={{
            width: px(90),
            height: px(222),
            border: '1px solid black',
            borderRadius: px(15),
            backgroundColor: '#082341',
            paddingTop: px(20),
            paddingBottom: px(10),
            textAlign: 'center',
          }}
        >
          <div
            style={{
              paddingRight: px(16.5),
              paddingLeft: px(21.1),
              height: px(43),
              marginBottom: px(12),
            }}
          >
            <Icon
              type={TypesIcon.BOAT}
              viewBox="0 0 52.429 42.517"
              width={px(52.429)}
              height={px(42.517)}
            />
          </div>
          <p style={{ fontSize: px(10), lineHeight: px(14), color: 'white' }}>ЛОДКА</p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
              marginTop: px(-1),
            }}
          >
            СНАСТИ
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
              marginTop: px(-1),
            }}
          >
            ПРИКОРМКА
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
              marginTop: px(-1),
            }}
          >
            ОБОРУДОВАНИЕ
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
              marginTop: px(-1),
            }}
          >
            ...
          </p>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              color: 'white',
              marginTop: px(10),
              marginBottom: px(10),
            }}
          >
            УСЛУГИ
          </p>
          <div style={{ display: 'inline-block', paddingLeft: px(10) }}>
            <Checkbox checked={type === 'SERVICE'} onChange={() => setType('SERVICE')} />
          </div>
        </div>
      </div>

      <div className="container" style={{ marginBottom: px(20) }}>
        <div
          style={{
            width: px(90),
            height: px(90),
            border: '1px solid black',
            borderRadius: px(15),
            paddingTop: px(15),
            paddingBottom: px(15),
            paddingLeft: px(12),
            paddingRight: px(12),
          }}
        >
          <div className="flex justify-center" style={{ opacity: 0.5, marginBottom: px(4.4) }}>
            <Icon
              type={TypesIcon.ACCESS}
              viewBox="0 0 24.703 26.238"
              width={px(24.703)}
              height={px(26.238)}
              fill="#000000"
            />
          </div>
          <p
            style={{
              opacity: 0.5,
              textAlign: 'center',
              fontSize: px(20),
              lineHeight: px(27),
            }}
          >
            Допуск
          </p>
        </div>
      </div>

      <div className="container" style={{ marginBottom: px(20) }}>
        <ObjectPriceDiscountAction
          priceDiscountAction={priceDiscountAction}
          handlePriceDiscountActionChange={handlePriceDiscountActionChange}
        />
      </div>

      <div className="container" style={{ marginBottom: px(20) }}>
        <Dropdown
          items={locations?.map(({ name: label, id: value }) => ({ label, value }))}
          // eslint-disable-next-line unicorn/consistent-destructuring
          value={selectedLocation?.id}
          onChange={id => {
            setUserProfile({ selectedLocationId: locations?.find(i => i?.id === id)?.id });
          }}
        />
      </div>

      {locations &&
        selectedLocation.sectionGroups
          ?.slice()
          .sort((a, b) => a.id - b.id)
          .map(item => (
            <PriceGroup
              type={type}
              key={item.id}
              data={item}
              sectors={selectedLocation.sections?.filter(it => it.sectionGroupId === item.id)}
            />
          ))}
      <div className="container">
        <Button
          marginTop={0}
          borderRadius={0}
          height={60}
          className="w-full"
          onClick={() => setShowGroupModal(true)}
        >
          Создать новую группу
        </Button>
      </div>

      {showGroupModal && (
        <GroupModal
          show={showGroupModal}
          onClose={() => setShowGroupModal(false)}
          noDraggable
          price
        />
      )}

      {selectedSector && (
        <div className="bottom_overlay-buttons">
          <div
            style={{
              gap: px(10),
            }}
            className="flex"
          >
            <RoundedButton bgShadow onClick={() => setShowGroupPicker(true)}>
              <Icon
                type={TypesIcon.MOVETOANOTHERGROUP}
                viewBox="0 0 26.215 30.616"
                width={px(26.215)}
                height={px(30.616)}
              />
            </RoundedButton>
            {/* TODO */}
            <RoundedButton bgShadow onClick={() => {}}>
              <Icon
                type={TypesIcon.SMALLBASKET}
                viewBox="0 0 20.5 25.231"
                width={px(20.5)}
                height={px(25.231)}
              />
            </RoundedButton>
          </div>
        </div>
      )}

      {/* <Picker
        singleItem
        title="Группа"
        show={showGroupPicker}
        onClick={() => {
          console.log('groups', groups); // TODO
          const formData = new FormData();
          formData.append('groupId', '1');
          handleMoveSector(selectedSector, formData);
        }}
        onClose={() => setShowGroupPicker(false)}
        data={{
          groups: locations
            ?.filter(item => item.id === selectedLocationId)[0]
            ?.allowanceSectionGroups.map(item => item.groupNumber)
            .slice()
            .sort(),
        }}
        onChange={({ groups }) => setGroups(groups)}
        value={{
          groups,
        }}
        button
        isLine
      /> */}
    </div>
  );
};

export default Price;
