import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

import { findCard } from '../actions/card';
import { addLeadingZeros } from '../constants/Function';
import { px } from '../constants/Px';
import { Button } from './button';
import { Modal } from './portals';

export const ClubCardRequest = ({ isOpen, onClose, buttonTitle, onChangeValues }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [values, setValues] = useState({
    cardId: '0000',
  });

  const handleChangeCode = event => {
    const number = event?.target?.value?.replace(/[^1-9]/g, '');

    setValues({
      ...values,
      profileId: `ID ${addLeadingZeros(number)}`,
    });
  };

  const onCLickButtonSubmit = async () => {
    const { payload } = await dispatch(findCard({ cardId: values?.cardId }));
    console.log('payload', payload?.data?.id);
    if (payload?.data?.id) {
      navigate('/delete-card', { state: { cardId: values?.cardId } });
    } else {
    }
  };

  return (
    <Modal title="Запрос Клубной Карты" isOpen={isOpen} onClose={onClose} isLine>
      <div
        style={{
          padding: `${px(0)} ${px(15)} ${px(80)} ${px(15)}`,
        }}
      >
        <div
          style={{
            paddingTop: px(19),
            paddingBottom: px(3),
          }}
          className="flex items-center justify-center"
        >
          <p
            style={{
              fontSize: px(32),
              lineHeight: px(43),
              paddingLeft: px(10),
            }}
            className="font-light"
          >
            Виртуальная
          </p>
        </div>

        <p
          style={{
            fontSize: px(15),
            lineHeight: px(20),
            paddingBottom: px(16),
          }}
          className="font-normal "
        >
          карта идентична пластиковой. Имеет те же условия.
        </p>
        <div
          style={{
            paddingBottom: px(10),
          }}
          className="flex items-center justify-between"
        >
          <div>
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                paddingRight: px(9),
              }}
              className="font-normal"
            >
              №
            </p>
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(15),
              }}
              className="font-normal"
            >
              Пластик- карты
            </p>
          </div>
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

        {buttonTitle && (
          <Button
            className="w-full border-[1px] border-solid border-[#dddddd]"
            marginTop={20}
            height={60}
            borderRadius={0}
            onClick={onCLickButtonSubmit}
          >
            Отправить
          </Button>
        )}
        <div
          style={{
            fontSize: px(15),
            lineHeight: px(20),
            paddingBottom: px(20),
          }}
          className="font-normal"
        >
          Прикрепить JPG подтверждения
        </div>
      </div>
    </Modal>
  );
};

export default ClubCardRequest;
