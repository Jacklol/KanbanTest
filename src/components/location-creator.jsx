/* eslint-disable sonarjs/no-duplicate-string */
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { createLocation, getLocations } from '../actions/location/thunks';
import { px } from '../constants/Px';
import { authSelector } from '../selectors/auth';
import { locationsSelector } from '../selectors/location';
import { StyledInput } from './styled-input';

export const LocationCreator = ({
  openFishingMenu,
  setActiveIndex,
  closeLocation,
  setModalType,
  id,
}) => {
  const navigate = useNavigate();
  const auth = useSelector(authSelector);
  const [locationTitle, setLocationTitle] = useState('');
  const dispatch = useDispatch();
  const locations = useSelector(locationsSelector);

  console.log('locations', locations);

  const changeLocationTitle = e => {
    setLocationTitle(e.target.value);
  };

  const handleKeyPress = e => {
    if (e.key === 'Enter') {
      const create = async () => {
        await dispatch(createLocation({ name: locationTitle, eventId: +id }));
        await dispatch(getLocations({ id }));
      };
      create();
      setLocationTitle('');
    }
  };

  useEffect(() => {
    dispatch(getLocations({ id }));
  }, []);

  useEffect(() => {
    if (!auth) navigate('/login');
  }, []);

  return (
    <div style={{ overflowY: 'auto', height: '100%', paddingBottom: px(30) }}>
      <p
        className="mb-[20px] text-center"
        style={{
          paddingTop: px(5),
          marginBottom: px(30),
        }}
      >
        Предложения
      </p>
      <div className="container">
        <p
          style={{
            fontSize: px(32),
            lineHeight: px(43),
          }}
        >
          Создать локацию
        </p>
        <p
          style={{
            fontSize: px(15),
            lineHeight: px(20),
            marginBottom: px(48),
          }}
        >
          Добавляйте водоемы, объекты, места отдыха и структуру для бронирования
        </p>
        <div style={{ marginBottom: px(10) }}>
          <StyledInput
            value={locationTitle}
            title="Название места"
            placeholder="ХХХХХХХХ"
            onChange={e => changeLocationTitle(e)}
            onKeyDown={e => handleKeyPress(e)}
          />
        </div>
        {locations?.map((item, index) => (
          <button
            className="location-button"
            key={item.id}
            type="button"
            // onClick={} - устанавливает текущую локацию и открываем другую DraggableModal
            onClick={() => {
              openFishingMenu();
              closeLocation();
              setActiveIndex(index);
              setModalType(1)
            }}
            style={{
              width: px(290),
              height: px(60),
              paddingLeft: px(18),
              marginBottom: px(10),
              fontSize: px(20),
              fontWeight: 400,
              textAlign: 'left',
            }}
          >
            {item.name}
          </button>
        ))}

        <button
          type="button"
         onClick={()=>{openFishingMenu();
              closeLocation();
              setModalType(2)}}  //</div></div>устанавливает текущую локацию и открываем другую DraggableModal
          style={{
            width: px(290),
            height: px(60),
            paddingLeft: px(18),
            marginBottom: px(10),
            border: '1px solid rgba(0, 0, 0, 0.3)',
            fontSize: px(20),
            fontWeight: 400,
            textAlign: 'left',
          }}
        >
          Общая территория
        </button>
        <button
          type="button"
         onClick={()=>{openFishingMenu();
              closeLocation();
              setModalType(3)}}  //</div></div>устанавливает текущую локацию и открываем другую DraggableModal
          style={{
            width: px(290),
            height: px(60),
            paddingLeft: px(18),
            marginBottom: px(10),
            border: '1px solid rgba(0, 0, 0, 0.3)',
            fontSize: px(20),
            fontWeight: 400,
            textAlign: 'left',
          }}
        >
          Типо услуги
        </button>
      </div>
    </div>
  );
};
