import Elips from '@assets/images/elips.png';
import React, { useContext, useLayoutEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import { getProfile } from '../../../actions/profile';
import { TypesIcon } from '../../../types/TypesIcon';
import { Icon } from '../../shared';
import { px } from '../../utils';
import { bookingContext } from '../context';
import { Header } from '../shared/header';

const rulesItemsArray = [
  { label: 'Фото ваших выездов', type: 'tripsPhoto', value: true, required: false },
  { label: 'Клубная Карта', type: 'card', value: false, required: true },
  { label: 'Рекомендации', type: 'recomendation', value: true, required: false },
  { label: 'Спортивная команда', type: 'team', value: true, required: false },
  { label: 'Спортивный клуб', type: 'club', value: true, required: false },
  { label: 'Книжка спортсмена', type: 'book', value: true, required: false },
];

const importantRulesArray = [
  {
    label:
      'При отсутствии необходимого оборудования или несоблюдения правил водоема, вам могут запретить въезд или ловлю. Деньги в этом случае не возвращаются',
  },
  {
    label:
      'Пойманную рыбу, НЕ ВЫНОСЯ ЗА ПРЕДЕЛЫ СЕКТОРА, можно сфотографировать, а затем необходимо обязательно отпустить',
  },
  { label: 'Использовать только профессиональные снасти и монтажи, не травмирующие рыбу' },
  { label: 'Использовать карповый мат' },
  { label: 'Использовать карповый подсак с мелкими ячейками' },
  { label: 'Использовать специальную сумку для взвешивания и/или хранения рыб и для фотосессий' },
  { label: 'Использовать септик для обработки ран у рыбы' },
];

export const AccessReservation = () => {
  const [urlLogoImage, setUrlLogoImage] = useState(null);
  const [objectId, setObjectId] = useState(null);
  const [isUserOwnerObject, setIsUserOwnerObject] = useState(null);
  const [userId, setUserId] = useState(null);
  const [inputValue, setInputValue] = useState(false);
  const dispatch = useDispatch();
  const { data } = useContext(bookingContext);
  const navigate = useNavigate();
  const { id, createdById, EventAttachment: objectIconsArray } = data?.object?.value?.data ?? {};

  console.log(data);

  useLayoutEffect(() => {
    dispatch(getProfile()).then(res => setUserId(res.payload.data.id));
    if (objectIconsArray) {
      const image = objectIconsArray.find(item => item.type === 'LOGO');
      setUrlLogoImage(image?.imageUrl ?? null);
    }

    setObjectId(id);
    setIsUserOwnerObject(createdById === userId);
  }, [userId, urlLogoImage, objectId]);

  const isAllRulesComplies = () => rulesItemsArray.some(item => !item.value && item.required);

  return (
    <main>
      <Header
        backHandler={() => {
          navigate(`/object/${id}`);
        }}
      />
      <div
        style={{
          paddingRight: px(15),
          paddingLeft: px(15),
          marginTop: px(33),
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div style={{ width: px(190), height: px(64), marginBottom: px(6) }}>
            <h1 style={{ fontSize: px(32), textAlign: 'left', fontWeight: 300 }}>
              Принципы ловли рыбы
            </h1>
          </div>
          <div
            style={{ width: px(50), height: px(50), borderRadius: '50%' }}
            className="shadow-2xl"
          >
            <Icon
              type={TypesIcon.ERRORATTENTION}
              viewBox="9 6 51 51"
              width={px(50)}
              height={px(50)}
            />
          </div>
          <div>
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(18),
                fontWeight: 400,
                marginBottom: px(29),
              }}
            >
              на спортивных водоемах и прудах с тарифом «поймал - отпусти»
            </p>
          </div>
        </div>
        <div>
          <h4 style={{ marginBottom: px(14), fontSize: px(20), fontWeight: 400 }}>
            Важные правила:
          </h4>
          <div style={{ marginBottom: px(27) }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div
                style={{
                  width: px(20),
                  height: px(10),
                  borderRadius: px(15),
                  overflow: 'hidden',
                }}
              >
                <img
                  src={`${Elips}`}
                  alt="elips-alt"
                  style={{ objectFit: 'cover', width: px(10), height: px(10) }}
                />
              </div>
              <p style={{ width: px(267), fontSize: px(15), fontWeight: 400, lineHeight: px(18) }}>
                Заполнить в Личном кабинете свою
                <Link
                  style={{
                    display: 'inline-block',
                    fontSize: px(15),
                    color: '#0A84FE',
                    fontWeight: 400,
                    lineHeight: px(18),
                  }}
                  to="/profile/edit"
                >
                  Регистрационную карту
                </Link>
                &nbsp;если у вас недостает необходимых данных. На этом водоеме и/или секторе
                доступно бронирование при наличии:
              </p>
            </div>
          </div>
          {rulesItemsArray.map(el => (
            <div key={el.label}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: px(25),
                }}
              >
                <span
                  style={{
                    fontSize: px(15),
                    fontWeight: 400,
                    color: el.required && !el.value ? '#FF0A0A' : 'black',
                  }}
                >
                  {el.label}
                </span>
                {el.value ? (
                  <div style={{ width: px(17), height: px(17), backgroundColor: '#0A84FE' }} />
                ) : (
                  <div
                    style={{ width: px(17), height: px(17), borderWidth: 1, borderColor: 'black' }}
                  />
                )}
              </div>
            </div>
          ))}
          {isAllRulesComplies() ? (
            <p style={{ fontSize: px(15), marginBottom: px(29) }}>
              * Красным шрифтом отмечены разделы которые необходимо заполнить, чтобы бронирование
              стало доступным
            </p>
          ) : null}
        </div>
        <div>
          {importantRulesArray.map(rule => (
            <div
              key={rule.label}
              style={{ display: 'flex', alignItems: 'center', marginBottom: px(33) }}
            >
              <div
                style={{
                  width: px(20),
                  height: px(10),
                  borderRadius: px(15),
                  overflow: 'hidden',
                }}
              >
                <img
                  src={`${Elips}`}
                  alt="elips-alt"
                  style={{ objectFit: 'cover', width: px(10), height: px(10) }}
                />
              </div>
              <p style={{ width: px(267), fontSize: px(15), fontWeight: 400, lineHeight: px(18) }}>
                {rule.label}
              </p>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: px(24) }}>
          <input
            style={{
              width: px(31),
              height: px(31),
              marginRight: px(10),
            }}
            type="radio"
            name="inputRadio"
            value={inputValue}
            checked={inputValue}
            onChange={() => {
              setInputValue(!inputValue);
              // TODO: set back logik
            }}
            onClick={() => {
              setInputValue(!inputValue);
            }}
          />
          <Link
            style={{
              display: 'inline-block',
              fontSize: px(15),
              color: '#0A84FE',
              fontWeight: 400,
              lineHeight: px(18),
            }}
            to={`/booking/${data?.object?.value?.data.id}/terms-and-conditions`}
          >
            Полные Условия и Правила
          </Link>
        </div>
        <button
          // TODO: Add if user have club cart buton is active alwase
          disabled={isAllRulesComplies() && inputValue}
          style={{
            width: px(290),
            height: px(60),
            marginBottom: px(60),
            backgroundColor: '#0A84FE',
            color: 'white',
            fontSize: px(20),
            cursor: 'pointer',
            opacity: isAllRulesComplies && inputValue ? '100%' : '50%',
          }}
          type="button"
          onClick={() => {
            // TODO: send data to server
          }}
        >
          Согласен
        </button>
      </div>
    </main>
  );
};
