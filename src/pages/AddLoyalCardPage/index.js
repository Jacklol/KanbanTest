import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { createCard } from '../../actions/card';
import {
  Button,
  CardInformation,
  DatePicker,
  FooterDropdown,
  HeaderColorBack,
  ObjectDescriptionTextarea,
  SelectPhotoForCard,
} from '../../components';
import { AddLoyalCard } from '../../components/add-loyal-card';
import { cardDiscount, kinds, period, types } from '../../constants/Component/add-loyal-card';
import { cardTypes, titles } from '../../constants/Component/cards-types';
import { priceData } from '../../constants/Component/date-picker';
import {
  addYearsToDate,
  createObjectDram,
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
  const { state } = useLocation();
  const activeId = useSelector(authActiveIdSelector);

  const [show, setShow] = useState(false);
  const [drumId, setDrumId] = useState(1);
  const [openDropdownIds, setOpenDropdownIds] = useState([]);
  const [selectedOption, setSelectedOption] = useState('logo');
  const [values, setValues] = useState({
    allowance: '',
    generalInformation: '',
    applicationScope: '',
    agreement: '',
    termsOfUse: '',
    name: 'Classic',
    kind: 'Скидочная',
    cardDiscount: '10%',
    priceFirstNumber: '0',
    priceSecondNumber: '0',
    priceThirdNumber: '0',
    // month: 'Март',
    // year: '2023',
    period: 'Точная дата',
    type: 'С оплатой',
    text: '',
  });

  const handleInputChange = (key, value) => {
    setValues(previousInputs => ({
      ...previousInputs,
      [key]: value,
    }));
  };

  const handleOptionChange = event => setSelectedOption(event.target.value);

  const handleNavigateBack = () => {
    navigate(-1);
  };

  const openPicker = value => {
    console.log(value);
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

  const handleChangeCode = event => {
    setValues({
      ...values,
      name: event.target.value,
    });
  };

  const drumData = [
    // {
    //   drumId: 1,
    //   title: 'Имя карты',
    //   data: {
    //     name: names,
    //   },
    //   value: values?.name,
    // },
    {
      drumId: 1,
      title: 'Вид карты',
      data: createObjectDram(['kind'], kinds),
      value: values?.kind,
    },
    {
      drumId: 2,
      title: 'Тип карты',
      data: createObjectDram(['type'], types),
      value: values?.type,
    },
    {
      drumId: 3,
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
      drumId: 4,
      title: 'Статус карты',
      data: createObjectDram(['cardDiscount'], cardDiscount),
      value: values?.cardDiscount,
    },
    {
      drumId: 5,
      title: 'Срок действия',
      // data: createObjectDram(['month', 'year'], periodData?.month, periodData?.year),
      data: createObjectDram(['period'], period),
      value: values?.period,
    },
  ];

  const onClickButtonSubmit = async () => {
    const { payload } = await dispatch(
      createCard({
        allowance: values?.allowance,
        generalInformation: values?.generalInformation,
        applicationScope: values?.applicationScope,
        agreement: values?.agreement,
        name: values?.name,
        ///  три значения
        receiptConditions:
          values?.type === 'С оплатой'
            ? sumThreeStrings(
                values.priceFirstNumber,
                values.priceSecondNumber,
                values.priceThirdNumber,
              ).toString()
            : 0,
        cardDiscount: removePercent(values?.cardDiscount),
        cardPaymentType: values?.type === 'С оплатой' ? 'PAID' : 'FREE',
        cardType: cardTypes?.[values?.kind],
        endMonth: formatMonth(values?.month),
        endDay: formatYear(values?.year),
        displayLogo: false,
        eventId: activeId?.toString(),
      }),
    );

    if (payload?.status === 201) {
      navigate('/card-types');
    }
  };

  const onchangeValue = element => {
    switch (drumId) {
      // case 1: {
      //   setValues({
      //     ...element,
      //     name: element?.name,
      //   });

      //   break;
      // }
      case 1: {
        setValues({
          ...element,
          kind: element?.kind,
        });

        break;
      }
      case 2: {
        setValues({
          ...element,
          type: element?.type,
        });

        break;
      }
      case 3: {
        if (values?.type === 'С оплатой') {
          setValues({
            ...element,
            priceFirstNumber: element?.priceFirstNumber,
            priceSecondNumber: element?.priceSecondNumber,
            priceThirdNumber: element?.priceThirdNumber,
          });
        }
        break;
      }
      case 4: {
        setValues({
          ...element,
          cardDiscount: element?.cardDiscount,
        });

        break;
      }
      case 5: {
        setValues({
          ...element,
          period: element?.period,
          // month: element?.month,
          // year: element?.year,
        });

        break;
      }
      default: {
        break;
      }
    }
  };
  console.log('2', addYearsToDate('1 год'));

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
      <main
        style={{
          paddingBottom: px(80),
        }}
      >
        <p
          style={{
            fontSize: px(32),
            lineHeight: px(32),
            marginTop: px(20),
          }}
          className="text-center font-light"
        >
          {state?.id ? 'Редактировать карту' : 'Создать карту'}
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
          validity={addYearsToDate(values?.period)}
        />
        <div
          style={{
            paddingLeft: px(15),
            paddingRight: px(15),
          }}
        >
          <div
            style={{
              paddingTop: px(25),
              paddingBottom: px(25),
            }}
            className="flex items-center justify-between border-b-[1px] border-solid border-black border-opacity-30 "
          >
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
              className="font-normal"
            >
              Имя карты
            </p>
            <div>
              <input
                type="text"
                name="my-input"
                className="font-normal"
                style={{
                  height: px(36),
                  width: px(180),
                  fontSize: px(20),
                  lineHeight: px(26),
                  textAlign: 'right',
                  border: 'none',
                  appearance: 'none',
                  outline: 'none',
                }}
                maxLength="10"
                value={values.name}
                onChange={handleChangeCode}
              />
            </div>
          </div>
          <CardInformation data={drumData} onChange={openPicker} />
          {/* {Object.keys(values)
            .slice(0, 1)
            .map(item => (
              <FooterDropdown
                handleComponentClick={() => handleComponentClick(item)}
                key={item}
                paddingTop={openDropdownIds.includes(item) ? 22 : 26}
                labelFontSize={openDropdownIds.includes(item) ? 20 : 15}
                labelLineHeight={openDropdownIds.includes(item) ? 26 : 20}
                footerIcon
                label={titles?.[item]}
                color="#000"
                optionsColorBlack
                fill="black"
                isBorderOpacity
              >
                <div
                  style={{
                    paddingBottom: px(5),
                    width: '100%',
                  }}
                >
                  <ObjectDescriptionTextarea
                    objectStyles={{
                      height: 140,
                      placeholder: 'Вставьте текст или напишите…',
                      paddingTop: 4,
                      paddingLeft: 18,
                      paddingRight: 18,
                      textareaHeight: 132,
                    }}
                    objectKey={item}
                    value={values?.[item]}
                    setValue={handleInputChange}
                    handleInputChange
                  />
                </div>
              </FooterDropdown>
            ))} */}
          <div
            style={{
              paddingTop: px(23),
              paddingBottom: px(15),
            }}
            className="border-b-[1px] border-solid border-black border-opacity-30"
          >
            <SelectPhotoForCard
              selectedOption={selectedOption}
              handleOptionChange={handleOptionChange}
            />
          </div>
          {Object.keys(values)
            .slice(1, 5)
            .map(item => (
              <FooterDropdown
                handleComponentClick={() => handleComponentClick(item)}
                key={item}
                paddingTop={openDropdownIds.includes(item) ? 22 : 26}
                labelFontSize={openDropdownIds.includes(item) ? 20 : 15}
                labelLineHeight={openDropdownIds.includes(item) ? 26 : 20}
                footerIcon
                label={titles?.[item]}
                color="#000"
                optionsColorBlack
                fill="black"
                isBorderOpacity
              >
                <div
                  style={{
                    paddingBottom: px(5),
                    width: '100%',
                  }}
                >
                  <ObjectDescriptionTextarea
                    objectStyles={{
                      height: 140,
                      placeholder: 'Вставьте текст или напишите…',
                      paddingTop: 4,
                      paddingLeft: 18,
                      paddingRight: 18,
                      textareaHeight: 132,
                    }}
                    objectKey={item}
                    value={values?.[item]}
                    setValue={handleInputChange}
                    handleInputChange
                  />
                </div>
              </FooterDropdown>
            ))}
          <FooterDropdown
            handleComponentClick={() => handleComponentClick()}
            key="info"
            paddingTop={openDropdownIds.includes('info') ? 24 : 22}
            labelFontSize={openDropdownIds.includes('info') ? 20 : 15}
            labelLineHeight={openDropdownIds.includes('info') ? 26 : 20}
            footerIcon
            label="Обслуживание клиентов"
            color="#000"
            optionsColorBlack
            fill="black"
            isBorderOpacity
          >
            <div>
              <p
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
                className="font-normal text-[#0A84FE]"
              >
                +7 800 5009000
              </p>
              <div className="flex items-center">
                <p
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                    paddingRight: px(10),
                  }}
                  className="font-normal"
                >
                  Email:
                </p>
                <p
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),
                  }}
                  className="font-normal text-[#0A84FE]"
                >
                  help@skolkovo.com
                </p>
              </div>
            </div>
          </FooterDropdown>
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
        </div>
      </main>
    </div>
  );
};
