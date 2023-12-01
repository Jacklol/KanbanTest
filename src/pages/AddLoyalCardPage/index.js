import { Button, DatePicker } from '../../components';
import FooterDropdown from '../../components/footer-dropdown';
import React, { useState } from 'react';
import { px } from '../../constants/Px';
import { Icon } from '../../components/Icon';
import { TypesIcon } from '../../types/TypesIcon';
import { useNavigate } from 'react-router';
import AddLoyalCard from '../../components/add-loyal-card';
import {
  addLoyalCardPageLabels,
  kindAddLoyalCardPage,
  nameAddLoyalCardPage, pickerTitleAddLoyalCardPage,
  statusAddLoyalCardPage,
  typeAddLoyalCardPage,
  validityAddLoyalCardPage,
} from '../../constants/Component';
import AddLoyalCardPageTextarea from '../../components/add-loyal-card-page-textarea';
import AddLoyalCardPageClientsService from '../../components/add-loyal-card-page-clients-service';

export const AddLoyalCardPage = () => {
  const navigate = useNavigate();
  const handleNavigateBack = () => {
    navigate(-1);
  };

  const [show, setShow] = useState(false);
  const [id, setId] = useState(null);
  const [cardStatus, setCardStatus] = useState({ status: '10%' });
  const [validity, setValidity] = useState({ validity: '00/00' });
  const [cardKind, setCardKind] = useState({ kind: 'Скидочная' });
  const [cardType, setCardType] = useState({ type: 'Платная' });
  const [cardName, setCardName] = useState({ name: 'Classic' });

  const openPicker = (value) => {
    setId(value);
    setShow(true);
  };



  return (
    <div className='global-container '>
      <DatePicker
        singleItem={true}
        title={pickerTitleAddLoyalCardPage.map((item) => {
          return (item.id === id) && item.title
        })}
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
            : id === 6
            && validityAddLoyalCardPage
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
            : id === 6
            && setValidity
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
                  : id === 6
                  && validity

        }
        buttonTitle='Применить'
      />
      <div
        className='w-full flex flex-column justify-center '
        style={{
          height: px(60),
          paddingLeft: px(15),
        }}
      >
        <Icon
          type={TypesIcon.COLORBACK}
          viewBox='0 0 11.6 19.76'
          width={px(11.6)}
          height={px(19.76)}
          onClick={handleNavigateBack}
        />
      </div>
      <main>
        <p
          style={{
            fontSize: px(32),
            lineHeight: px(32),
            marginTop: px(20),
          }}
          className='font-light text-center'
        >
          Создать карту
        </p>

        <p
          className='font-normal text-center'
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
          className=' footer__dropdowns '
          style={{
            background: 'white',
          }}
        >
          {addLoyalCardPageLabels?.map((item) =>
            item.id !== 8 ? (
              <FooterDropdown
                onClick={
                  item.id === 1 || item.id === 2 || item.id === 3 || item.id === 5 || item.id === 6
                    ? () => openPicker(item.id)
                    : null
                }
                label={item?.label}
                isDropdownIcon={item?.isDropdownIcon}
                color={'#000'}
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
                fill={'black'}
                paddingTop={item?.paddingTop || 24}
                paddingBottom={item?.paddingBottom || 26}
                borderBottom={true}
                borderTop={item?.bottomTop || false}
                fontSize={15}
                lineHeight={20}
              >
                {item?.id === 10 ? (
                  <AddLoyalCardPageTextarea />
                ) : (item?.id === 12) &&
                  <AddLoyalCardPageClientsService />
                }
              </FooterDropdown>
            ) : (
              <div
                className='flex flex-column'
                style={{
                  gap: px(10),
                  paddingTop: px(10),
                  paddingBottom: px(10),
                }}
              >
                {item?.links.map((element) => (
                  <p
                    className='text-[#0a84fe] font-normal'
                    style={{
                      fontSize: px(15),
                      lineHeight: px(20),
                    }}
                  >
                    {element?.label}
                  </p>
                ))}
              </div>
            ),
          )}
        </div>
        <div
          style={{
            paddingRight: px(15),
            paddingLeft: px(15),
          }}
        >
          <Button className='w-full' height={60} borderRadius={0} marginTop={20} marginBottom={20}>
            Создать
          </Button>
          <p
            className='text-[#fa0303] text-center font-normal'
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
