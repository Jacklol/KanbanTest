import React, { useState } from 'react';
import { useNavigate } from 'react-router';

import { Button, DatePicker, HeaderColorBack } from '../../components';
import { AddLoyalCard } from '../../components/add-loyal-card';
import { AddLoyalCardPageClientsService } from '../../components/add-loyal-card-page-clients-service';
import { AddLoyalCardPageTextarea } from '../../components/add-loyal-card-page-textarea';
import { FooterDropdown } from '../../components/footer-dropdown';
import {
  addLoyalCardPageLabels,
  kindAddLoyalCardPage,
  nameAddLoyalCardPage,
  pickerTitleAddLoyalCardPage,
  statusAddLoyalCardPage,
  typeAddLoyalCardPage,
  validityAddLoyalCardPage,
} from '../../constants/Component';
import { px } from '../../constants/Px';
import { createObjectDram } from '../../constants/Function';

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

  const [value, setValue] = useState({
    status: '10%',
    validity: '00/00',
    kind: 'Скидочная',
    type: 'Платная',
    name: 'Classic',
  });

  const drumData = [
    {
      pickerId: 1,
      title: '',
      data: createObjectDram(['status'], periodEndData?.periodEnd),
    },
    {
      pickerId: 2,
      title: startPeriod,
      data: createObjectDram(['validity'], periodEndData?.periodEnd),
    },
    {
      pickerId: 3,
      title: startPeriod,
      data: createObjectDram(['kind'], periodEndData?.periodEnd),
    },
    {
      pickerId: 4,
      title: startPeriod,
      data: createObjectDram(['type'], periodEndData?.periodEnd),
    },
    {
      pickerId: 5,
      title: startPeriod,
      data: createObjectDram(['name'], periodEndData?.periodEnd),
    },
  ];

  const onchangeValue = value => {
    if (drumId === 1) {
      setValue({
        ...value,
        status: value?.status,
      });
    } else if (drumId === 2) {
      setValue({
        ...value,
        validity: value?.validity,
      });
    } else if (drumId === 3) {
      setValue({
        ...value,
        kind: value?.kind,
      });
    } else if (drumId === 4) {
      setValue({
        ...value,
        type: value?.type,
      });
    } else if (drumId === 5) {
      setValue({
        ...value,
        name: value?.name,
      });
    }
  };
  return (
    <div className="global-container ">
      <DatePicker
        isLine
        modalId={1}
        singleItem
        title={drumData?.[drumId - 1]?.title}
        show={show}
        setShow={setShow}
        data={drumData?.[drumId - 1]?.data}
        setPickerValue={onchangeValue}
        pickerValue={value}
        buttonTitle="Применить"
      />
      {/* <DatePicker
        singleItem
        title={pickerTitleAddLoyalCardPage.map(item => item.id === id && item.title)}
        setShow={setShow}
        show={show}
        data={
          id === 1
            ? nameAddLoyalCardPage
            : id === 2
              ? kindAddLoyalCardPage
              : id === 3
                ? typeAddLoyalCardPage
                : id === 5
                  ? statusAddLoyalCardPage
                  : id === 6 && validityAddLoyalCardPage
        }
        setPickerValue={
          id === 1
            ? setCardName
            : id === 2
              ? setCardKind
              : id === 3
                ? setCardType
                : id === 5
                  ? setCardStatus
                  : id === 6 && setValidity
        }
        pickerValue={
          id === 1
            ? cardName
            : id === 2
              ? cardKind
              : id === 3
                ? cardType
                : id === 5
                  ? cardStatus
                  : id === 6 && validity
        }
        buttonTitle="Применить"
        isLine
      /> */}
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
          status={cardStatus?.status}
          name={cardName?.name}
          validity={validity?.validity}
        />

        <div
          className=" footer__dropdowns "
          style={{
            background: 'white',
          }}
        >
          {addLoyalCardPageLabels?.map(item =>
            item.id === 8 ? (
              <div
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
                          ? cardStatus?.status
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
          )}
        </div>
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
