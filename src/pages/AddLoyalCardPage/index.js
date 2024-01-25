import React, { useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { createCard } from '../../actions/card';
import {
  Button,
  CardInformation,
  DatePicker,
  FooterDropdown,
  HeaderColorBack,
  ObjectDescriptionTextarea,
} from '../../components';
import { AddLoyalCard } from '../../components/add-loyal-card';
import { cardDiscount, kinds, names, types } from '../../constants/Component/add-loyal-card';
import { periodData, priceData } from '../../constants/Component/date-picker';
import {
  createObjectDram,
  formatDateForCard,
  formatMonth,
  formatYear,
  removePercent,
  sumThreeStrings,
} from '../../constants/Function';
import { px } from '../../constants/Px';
import { authActiveIdSelector } from '../../selectors/auth';

export const AddLoyalCardPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const activeId = useSelector(authActiveIdSelector);

  const [show, setShow] = useState(false);
  const [drumId, setDrumId] = useState(1);
  const [openDropdownIds, setOpenDropdownIds] = useState([]);
  const [values, setValues] = useState({
    name: 'Classic',
    kind: 'Скидочная',
    cardDiscount: '10%',
    priceFirstNumber: '0',
    priceSecondNumber: '0',
    priceThirdNumber: '0',
    month: 'Март',
    year: '2023',
    type: 'С оплатой',
    text: '',
  });

  const handleNavigateBack = () => {
    navigate(-1);
  };

  const openPicker = value => {
    setDrumId(value);
    setShow(true);
  };

  const handleComponentClick = id => {
    if (openDropdownIds.includes(id)) {
      setOpenDropdownIds(openDropdownIds.filter(item => item !== id));
    } else {
      setOpenDropdownIds([...openDropdownIds, id]);
    }
  };

  const drumData = [
    {
      drumId: 1,
      title: 'Имя карты',
      data: {
        name: names,
      },
      value: values?.name,
    },
    {
      drumId: 2,
      title: 'Вид карты',
      data: createObjectDram(['kind'], kinds),
      value: values?.kind,
    },
    {
      drumId: 3,
      title: 'Тип карты',
      data: createObjectDram(['type'], types),
      value: values?.type,
    },
    {
      drumId: 4,
      title: 'Условия получения',
      data: createObjectDram(
        ['priceFirstNumber', 'priceSecondNumber', 'priceThirdNumber'],
        priceData?.freeFirstNumber,
        priceData?.freeSecondNumber,
        priceData?.freeThirdNumber,
      ),
      value: sumThreeStrings(
        values?.priceFirstNumber,
        values?.priceSecondNumber,
        values?.priceThirdNumber,
      ),
    },
    {
      drumId: 5,
      title: 'Статус карты',
      data: createObjectDram(['cardDiscount'], cardDiscount),
      value: values?.cardDiscount,
    },
    {
      drumId: 6,
      title: 'Срок действия',
      data: createObjectDram(['month', 'year'], periodData?.month, periodData?.year),
      value: formatDateForCard(values?.month, values?.year),
    },
  ];

  const onClickButtonSubmit = useCallback(() => {
    dispatch(
      createCard({
        name: values?.name,
        ///  три значения
        receiptConditions: sumThreeStrings(
          values.priceFirstNumber,
          values.priceSecondNumber,
          values.priceThirdNumber,
        ).toString(),
        cardDiscount: removePercent(values?.cardDiscount),
        cardPaymentType: values?.type === 'С оплатой' ? 'PAID' : 'FREE',
        cardType: 'DISCOUNT',
        endMonth: formatMonth(values?.month),
        endDay: formatYear(values?.year),
        displayLogo: false,
        eventId: activeId?.toString(),
      }),
    );
  }, [dispatch]);

  const onchangeValue = element => {
    switch (drumId) {
      case 1: {
        setValues({
          ...element,
          name: element?.name,
        });

        break;
      }
      case 2: {
        setValues({
          ...element,
          kind: element?.kind,
        });

        break;
      }
      case 3: {
        setValues({
          ...element,
          type: element?.type,
        });

        break;
      }
      case 4: {
        setValues({
          ...element,
          priceFirstNumber: element?.priceFirstNumber,
          priceSecondNumber: element?.priceSecondNumber,
          priceThirdNumber: element?.priceThirdNumber,
        });

        break;
      }
      case 5: {
        setValues({
          ...element,
          cardDiscount: element?.cardDiscount,
        });

        break;
      }
      case 6: {
        setValues({
          ...element,
          month: element?.month,
          year: element?.year,
        });

        break;
      }
      default: {
        break;
      }
    }
  };

  return (
    <div className="global-container ">
      <DatePicker
        isLine
        modalId={1}
        singleItem
        title={`Создать карту. ${drumData?.[drumId - 1]?.title}`}
        show={show}
        setShow={setShow}
        data={drumData?.[drumId - 1]?.data}
        setPickerValue={onchangeValue}
        pickerValue={values}
        buttonTitle="Применить"
      />

      <HeaderColorBack onClick={handleNavigateBack} />
      <main>
        <p
          style={{
            fontSize: px(32),
            lineHeight: px(32),
            marginTop: px(20),
          }}
          className="text-center font-light"
        >
          Создать карту
        </p>

        <p
          className="text-center font-normal"
          style={{
            fontSize: px(15),
            lineHeight: px(20),
          }}
        >
          Создавайте сколько угодно карт с <br /> разными номиналами и условиями.
        </p>
        <AddLoyalCard
          cardDiscount={values?.cardDiscount}
          name={values?.name}
          validity={formatDateForCard(values?.month, values?.year)}
        />
        <div
          style={{
            paddingLeft: px(15),
            paddingRight: px(15),
          }}
        >
          <CardInformation data={drumData} onChange={openPicker} />
        </div>

        <div
          className="footer__dropdowns"
          style={{
            background: 'white',
          }}
        >
          <FooterDropdown
            handleComponentClick={() => handleComponentClick('5')}
            key={5}
            labelFontSize={15}
            labelLineHeight={20}
            footerIcon
            label="Общая информация"
            color="#000"
            optionsColorBlack
            fill="black"
          >
            <ObjectDescriptionTextarea
              objectStyles={{
                height: 194,
                placeholder: 'Описание: с заглавной,  ….',
                paddingTop: 4,
                paddingLeft: 18,
                paddingRight: 18,
                bottom: 20,
              }}
              value={values.text}
              setValue={(_, text) => setValues({ ...values, text })}
            />
          </FooterDropdown>
          <FooterDropdown
            handleComponentClick={() => handleComponentClick('6')}
            key={5}
            labelFontSize={15}
            labelLineHeight={20}
            footerIcon
            label="Общая информация"
            color="#000"
            optionsColorBlack
            fill="black"
          >
            <ObjectDescriptionTextarea
              objectStyles={{
                height: 194,
                placeholder: 'Описание: с заглавной,  ….',
                paddingTop: 4,
                paddingLeft: 18,
                paddingRight: 18,
                bottom: 20,
              }}
              value={values.text}
              setValue={(_, text) => setValues({ ...values, text })}
            />
          </FooterDropdown>
        </div>

        <div
          style={{
            paddingRight: px(15),
            paddingLeft: px(15),
          }}
        >
          <Button
            onClick={onClickButtonSubmit}
            className="w-full"
            height={60}
            borderRadius={0}
            marginTop={20}
            marginBottom={20}
          >
            Создать
          </Button>
          <p
            className="text-center font-normal text-[#fa0303]"
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              paddingBottom: px(7),
            }}
          >
            Удалить карту
          </p>
        </div>
      </main>
    </div>
  );
};
