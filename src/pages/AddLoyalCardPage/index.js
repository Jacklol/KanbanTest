import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { createCard } from '../../actions/card';
import { getEvent } from '../../api/event';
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
  removePercent,
  sumThreeStrings,
} from '../../constants/Function';
import { px } from '../../constants/Px';
import { urlToBlob } from '../../new-architecture/utils/blob';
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
  useEffect(() => {}, [selectedOption]);
  const [values, setValues] = useState({
    allowance: '',
    generalInformation: '',
    applicationScope: '',
    agreement: '',
    useTerms: '',
    name: 'Classic',
    kind: 'Скидочная',
    cardDiscount: '10%',
    priceFirstNumber: '0',
    priceSecondNumber: '0',
    priceThirdNumber: '0',
    activeDate: 'Точная дата',
    type: 'С оплатой',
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
    {
      drumId: 1,
      title: { label: 'Вид карты', fontSize: 15 },
      data: createObjectDram(['kind'], kinds),
      value: values?.kind,
    },
    {
      drumId: 2,
      title: { label: 'Тип карты', fontSize: 15 },
      data: createObjectDram(['type'], types),
      value: values?.type,
    },
    {
      drumId: 3,
      title: { label: 'Условия получения', fontSize: 15 },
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
      title: { label: 'Статус карты', fontSize: 15 },
      data: createObjectDram(['cardDiscount'], cardDiscount),
      value: values?.cardDiscount,
    },
    {
      drumId: 5,
      title: { label: 'Срок действия', fontSize: 15 },
      // data: createObjectDram(['month', 'year'], periodData?.month, periodData?.year),
      data: createObjectDram(['activeDate'], period),
      value: values?.activeDate,
    },
  ];
  const [event, setEvent] = useState([]);
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const eventData = await getEvent({ id: activeId });
        setEvent(eventData.data);
      } catch (error) {
        console.error('Error fetching event:', error);
      }
    };
    fetchEvent();
  }, [activeId]);
  const [cardImage, setCardImage] = useState();
  const onClickButtonSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append('allowance', values?.allowance);
      formData.append('generalInformation', values?.generalInformation);
      formData.append('applicationScope', values?.applicationScope);
      formData.append('agreement', values?.agreement);
      formData.append('useTerms', values?.useTerms);
      formData.append('name', values?.name);
      formData.append('activeDate', values?.activeDate);
      formData.append(
        'receiptConditions',
        values?.type === 'С оплатой'
          ? sumThreeStrings(
              values.priceFirstNumber,
              values.priceSecondNumber,
              values.priceThirdNumber,
            ).toString()
          : '0',
      );
      formData.append('cardDiscount', removePercent(values?.cardDiscount));
      formData.append('cardPaymentType', values?.type === 'С оплатой' ? 'PAID' : 'FREE');
      formData.append('cardType', cardTypes?.[values?.kind]);
      formData.append('displayLogo', selectedOption === 'logo');
      formData.append('eventId', activeId?.toString());
      if (cardImage) {
        formData.append('file', await urlToBlob(cardImage), 'image.jpg');
      }
      const { payload } = await dispatch(createCard(formData));
      if (payload?.status === 201) {
        navigate('/card-types');
      }
    } catch (error) {
      console.error('Error during submission:', error);
    }
  };

  console.log(selectedOption);
  const onchangeValue = element => {
    switch (drumId) {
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
        });

        break;
      }
      default: {
        break;
      }
    }
  };
  console.log('EVENT>', event);
  return (
    <div className="global-container ">
      <DatePicker
        isLine
        modalId={1}
        singleItem
        title={`Создать карту. ${drumData?.[drumId - 1]?.title?.label}`}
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

        <div
          style={{
            paddingLeft: px(15),
            paddingRight: px(15),
          }}
        >
          <AddLoyalCard
            bgImage={cardImage}
            cardImage={cardImage}
            cardDiscount={values?.cardDiscount}
            name={values?.name}
            validity={addYearsToDate(values?.activeDate)}
            logo={{
              imageSrc: event?.EventAttachment?.filter(attachment => attachment.type === 'LOGO')[0]
                ?.imageUrl,
              showLogo: selectedOption === 'logo',
            }}
          />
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
              image={cardImage}
              onChange={setCardImage}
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
              <div className="flex flex-col items-start justify-start">
                {event?.EventContact?.mainPhone && (
                  <p
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                    className="font-normal text-[#0A84FE]"
                  >
                    {event?.EventContact?.mainPhone}
                  </p>
                )}
                {event?.EventContact?.secondaryPhone && (
                  <p
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                    className="font-normal text-[#0A84FE]"
                  >
                    {event?.EventContact?.secondaryPhone}
                  </p>
                )}
              </div>
              <p
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
                className="font-normal"
              >
                {event?.EventContact?.mainPhone && (
                  <p
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                    className="font-normal text-[#0A84FE]"
                  >
                    {event?.EventContact?.mainPhone}
                  </p>
                )}
                {event?.EventContact?.secondaryPhone && (
                  <p
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                    className="font-normal text-[#0A84FE]"
                  >
                    {event?.EventContact?.secondaryPhone}
                  </p>
                )}
              </p>
              {event?.EventContact?.mail && (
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
                    <p
                      style={{
                        fontSize: px(20),
                        lineHeight: px(26),
                      }}
                      className="font-normal text-[#0A84FE]"
                    >
                      {event?.EventContact?.mail}
                    </p>
                  </p>
                </div>
              )}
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
