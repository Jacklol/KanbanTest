import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

// eslint-disable-next-line import/no-unresolved
import { findCard } from '../../actions/card';
import {
  AddLoyalCard,
  Button,
  CardInformation,
  FooterDropdown,
  HeaderColorBack,
} from '../../components';
import { titles } from '../../constants/Component/cards-types';
import { addYearsToDate, formatDateForCardGet } from '../../constants/Function';
import { px } from '../../constants/Px';
import { cardSelector } from '../../selectors/card';

export const DeleteCardPage = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();

  const card = useSelector(cardSelector);
  const [openDropdownIds, setOpenDropdownIds] = useState([]);
  const [show, setShow] = useState(false);

  const navigate = useNavigate();

  const handleNavigate = path => {
    navigate(path);
  };

  const handleComponentClick = id => {
    if (openDropdownIds.includes(id)) {
      setOpenDropdownIds(openDropdownIds.filter(item => item !== id));
    } else {
      setOpenDropdownIds([...openDropdownIds, id]);
    }
  };

  const onClose = () => {
    setShow(false);
  };

  const onOpen = () => {
    setShow(true);
  };

  useEffect(() => {
    if (state?.cardId) {
      dispatch(findCard({ cardId: state?.cardId }));
    }
  }, [state?.cardId]);

  const drumData = [
    {
      drumId: 1,
      title: 'Имя Владельца',
      value: `ID: ${card?.id}`,
    },
    {
      drumId: 2,
      title: 'Статус карты',
      value: `${card?.cardDiscount} %`,
      color: '#0A84FE',
    },
    {
      drumId: 3,
      title: 'Вид карты. Название',
      value: card.name,
      color: '#0A84FE',
    },
  ];

  useEffect(() => {
    if (document.documentElement.classList.contains('lock')) {
      document.documentElement.classList.remove('lock');
    }
    return () => {
      if (document.documentElement.classList.contains('lock')) {
        document.documentElement.classList.add('lock');
      }
    };
  }, []);

  return (
    <div className="global-container">
      <HeaderColorBack onClick={() => handleNavigate(-1)} />
      <main>
        <div style={{ paddingBottom: px(80) }}>
          <div
            style={{
              paddingLeft: px(15),
              paddingRight: px(15),
            }}
          >
            <AddLoyalCard
              cardId={card?.id}
              cardDiscount={`${card?.cardDiscount}%`}
              name={card?.name}
              validity={addYearsToDate(card?.activeDate)}
            />
            <CardInformation key={card?.id} data={drumData} color="#0A84FE" />
            {['agreement', 'comment'].map(item => (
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
                  className="font-normal"
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                  }}
                >
                  {card?.[item]}
                </div>
              </FooterDropdown>
            ))}
            <Button
              className="w-full border-[1px] border-solid border-[#dddddd]"
              marginTop={20}
              height={60}
              borderRadius={0}
              onClick={() => {}}
            >
              Удалить
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};
