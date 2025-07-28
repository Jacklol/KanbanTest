/* eslint-disable sonarjs/no-duplicate-string */
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { Icon } from '@/new-architecture/shared';
import TypesIcon from '@/types/TypesIcon';

// TODO: move to new arch
import { createLocation } from '../../../../../actions/location/thunks';
import { LoaderComponent } from '../../../../../components';
import { StyledInput } from '../../../../../components/styled-input';
import { px } from '../../../../../constants/Px';
import { authSelector } from '../../../../../selectors/auth';
import { useProfile } from '../../../hooks';

const LocationButton = ({ item, onClick, dispatch, updateProfile }) => {
  const inputRef = useRef(null);
  const [isEdit, setIsEdit] = useState(false);
  const [inputValue, setInputValue] = useState(item.name);

  const handleSubmitEdit = async () => {
    await dispatch(
      createLocation({ name: inputValue, eventId: item.eventId, locationId: item.id }),
    );
    await updateProfile();
  };

  return (
    <div
      className="location-button"
      key={item.id}
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr) max-content max-content',
        gap: px(10),
        alignItems: 'center',
        width: px(290),
        paddingRight: px(10),
        marginBottom: px(10),
        fontSize: px(20),
        fontWeight: 400,

        lineHeight: px(20),
      }}
    >
      {isEdit ? (
        <input
          ref={inputRef}
          style={{
            all: 'unset',
            height: px(60),
            paddingLeft: px(18),
          }}
          value={inputValue}
          onBlur={() => {
            setIsEdit(false);
            handleSubmitEdit();
          }}
          placeholder="Название водоёма (пруда)"
          onChange={e => setInputValue(e.target.value)}
        />
      ) : (
        <button
          onClick={onClick}
          type="button"
          style={{
            overflow: 'hidden',
            WebkitBoxOrient: 'vertical',
            WebkitLineClamp: 1,
            textOverflow: 'ellipsis',
            whiteSpace: 'normal',
            textAlign: 'left',
            height: px(60),
            paddingLeft: px(18),
          }}
        >
          {inputValue}
        </button>
      )}

      <button type="button">
        <Icon
          onClick={() => {
            setIsEdit(!isEdit);
            setTimeout(() => {
              inputRef.current?.focus();
            }, 0);
          }}
          type={TypesIcon.PENSIL}
          width={px(18.51)}
          height={px(23.873)}
          viewBox="0 0 18.51 23.873"
          fill="#0A84FE"
        />
      </button>
      <button type="button">
        <Icon
          type={TypesIcon.EYECLOSE}
          width={px(26.47)}
          height={px(16.87)}
          viewBox="0 0 26.47 18.5"
        />
      </button>
    </div>
  );
};

export const AddLocation = ({ onClose }) => {
  const navigate = useNavigate();
  const auth = useSelector(authSelector);
  const [isLoading, setIsLoading] = useState(false);

  const [locationTitle, setLocationTitle] = useState('');
  const dispatch = useDispatch();
  const {
    data: { locations, object },
    updateFunction: updateProfile,
    setData: setProfile,
  } = useProfile();

  const changeLocationTitle = e => {
    setLocationTitle(e.target.value);
  };

  const handleKeyPress = e => {
    if (e.key === 'Enter') {
      const create = async () => {
        setIsLoading(true);
        await dispatch(createLocation({ name: locationTitle, eventId: object?.id }));
        await updateProfile();
        setIsLoading(false);
      };
      create();
      setLocationTitle('');
    }
  };

  useEffect(() => {
    if (!auth) navigate('/login');
  }, []);

  const handleButtonClick = item => {
    setProfile({ selectedLocationId: item?.id });
    if (onClose) onClose();
  };

  useEffect(() => {
    document.documentElement.classList.add('lock');

    return () => document.documentElement.classList.remove('lock');
  }, []);

  return (
    <>
      {isLoading && <LoaderComponent />}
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
          {locations?.map(item => (
            <LocationButton key={item.id} item={item} onClick={() => handleButtonClick(item)} />
          ))}
          <button type="button">
            <Icon
              type={TypesIcon.DOTS}
              width={px(28)}
              height={px(8)}
              viewBox="0 0 28 6"
              className="opacity-30 [&_*]:!fill-[#000000] [&_*]:!stroke-[#000000] "
            />
          </button>
        </div>
      </div>
    </>
  );
};

export default AddLocation;
