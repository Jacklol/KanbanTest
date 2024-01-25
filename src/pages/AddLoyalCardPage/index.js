import React, { useState } from 'react';
import { useNavigate } from 'react-router';

import {
  Button,
  CardInformation,
  DatePicker,
  FooterDropdown,
  HeaderColorBack,
} from '../../components';
import { AddLoyalCard } from '../../components/add-loyal-card';
import { cardDiscount, kinds, names, types } from '../../constants/Component/add-loyal-card';
import { periodData, priceData } from '../../constants/Component/date-picker';
import { createObjectDram, formatDateForCard, sumThreeStrings } from '../../constants/Function';
import { px } from '../../constants/Px';

export const AddLoyalCardPage = () => {
  const navigate = useNavigate();
  const handleNavigateBack = () => {
    navigate(-1);
  };

  const [show, setShow] = useState(false);
  const [drumId, setDrumId] = useState(1);

  const openPicker = value => {
    setDrumId(value);
    setShow(true);
  };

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
  });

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
      // No default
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
          className=" footer__dropdowns "
          style={{
            background: 'white',
          }}
        >
          <CardInformation data={drumData} onChange={openPicker} />
        </div>
        <div
          className="footer__dropdowns"
          // style={{
          //   background: 'white',
          // }}
        >
          <FooterDropdown footerIcon label="Реклама" options={[]} />
        </div>
        {/* {addLoyalCardPageLabels?.map(item =>   style={{
            background: 'white',
          }}
            item.id === 8 ? (
              <div
                key={item?.id}
                className="flex-column flex"
                style={{
                  gap: px(10),
                  paddingTop: px(10),
                  paddingBottom: px(10),
                }}
              >
                {item?.links.map(element => (
                  <p
                    className="font-normal text-[#0a84fe]"
                    style={{
                      fontSize: px(15),
                      lineHeight: px(20),
                    }}
                  >
                    {element?.label}
                  </p>
                ))}
              </div>
            ) : (
              <FooterDropdown
                onClick={
                  item.id === 1 || item.id === 2 || item.id === 3 || item.id === 5 || item.id === 6
                    ? () => openPicker(item.id)
                    : null
                }
                noOpenOption={item.id < 7}
                label={item?.label}
                isDropdownIcon={item?.isDropdownIcon}
                color="#000"
                value={
                  item?.id === 1
                    ? cardName?.name
                    : item?.id === 2
                      ? cardKind?.kind
                      : item?.id === 3
                        ? cardType?.type
                        : item?.id === 5
                          ? cardStatus?.cardDiscount
                          : item?.id === 6
                            ? validity?.validity
                            : item?.value
                }
                options={item?.option}
                optionsColorBlack
                labelFontSize={item?.labelFontSize || 15}
                labelLineHeight={item?.labelLineHeight || 20}
                fill="black"
                paddingTop={item?.paddingTop || 24}
                paddingBottom={item?.paddingBottom || 26}
                borderBottom
                borderTop={item?.bottomTop || false}
                fontSize={15}
                lineHeight={20}
              >
                {item?.id === 10 ? (
                  <AddLoyalCardPageTextarea />
                ) : (
                  item?.id === 12 && <AddLoyalCardPageClientsService />
                )}
              </FooterDropdown>
            ),
          )} */}

        <div
          style={{
            paddingRight: px(15),
            paddingLeft: px(15),
          }}
        >
          <Button className="w-full" height={60} borderRadius={0} marginTop={20} marginBottom={20}>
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
