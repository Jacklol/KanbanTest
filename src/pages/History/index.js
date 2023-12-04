import React from 'react';
import { Main } from '../../components';
import { px } from '../../constants/Px';
import { useDispatch, useSelector } from 'react-redux';
import { historySelector } from '../../selectors/history';
import { useEffect } from 'react';
import { getHistory } from '../../actions/history';

export const History = () => {
  const dispatch = useDispatch();
  const history = useSelector(historySelector);

  useEffect(() => {
    dispatch(getHistory());
  }, []);
  const osType = navigator.platform;
  console.log('osType', osType)


  return (
    <Main title='История посещен...' light lineHeight={32}>
      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          marginBottom: px(10),
        }}
        className='font-normal'
      >
        Заметили, что кто-то посещает систему без Вашего согласия? Измените код доступа в настройках
        личного кабинета
      </p>
      <div
        style={{
          marginTop: px(27),
        }}
      >
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
          className='font-normal'
        >
          Мобильная версия
        </p>
        <div className='flex flex-row'>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className='font-normal'
          >
            {' 09.06.2021 17:16 | ID: 7579086'}
          </p>
        </div>
      </div>
      <div
        style={{
          marginTop: px(27),
        }}
      >
        <p
          className='font-normal'
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
        >
          Мобильная версия
        </p>
        <div className='flex flex-row'>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className='font-normal'
          >
            {' 09.06.2021 17:16 | ID: 757944'}
          </p>
        </div>
      </div>
    </Main>
  );
};
