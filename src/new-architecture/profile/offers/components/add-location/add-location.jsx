/* eslint-disable sonarjs/no-duplicate-string */
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { editLocation } from '@/actions/location/thunks/edit-location';
import { Icon } from '@/new-architecture/shared';
import TypesIcon from '@/types/TypesIcon';

// TODO: move to new arch
import { createLocation } from '../../../../../actions/location/thunks';
import { LoaderComponent } from '../../../../../components';
import { StyledInput } from '../../../../../components/styled-input';
import { px } from '../../../../../constants/Px';
import { authSelector } from '../../../../../selectors/auth';
import { useProfile } from '../../../hooks';

const LocationButton = ({ item, onClick, dispatch, updateProfile, setProfile, locations }) => {
  const inputRef = useRef(null);
  const [isEdit, setIsEdit] = useState(false);
  const [inputValue, setInputValue] = useState(item.name);

  const nonEditableFields = ['Общая территория', 'Услуги'];

  const handleSubmitEdit = async isVisible => {
    setProfile({
      locations: locations.map(loc =>
        loc?.id === item?.id
          ? { ...item, isVisible: isVisible ?? item.isVisible, name: inputValue }
          : loc,
      ),
    });
    await dispatch(
      editLocation({
        name: inputValue,
        locationId: item.id,
        isVisible: isVisible ?? item.isVisible,
      }),
    );

    // await updateProfile();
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
          onClick={item?.isVisible && onClick}
          type="button"
          style={{
            overflow: 'hidden',
            WebkitBoxOrient: 'vertical',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            textAlign: 'left',
            height: px(60),
            paddingLeft: px(18),
          }}
        >
          {inputValue}
        </button>
      )}
      {!nonEditableFields.includes(item?.name) && (
        <>
          <button type="button" style={{ height: px(60) }}>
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
          <button
            onClick={() => handleSubmitEdit(!item?.isVisible)}
            style={{ color: '#0A84FE', height: px(60) }}
            type="button"
          >
            <Icon
              type={item?.isVisible ? TypesIcon.EYECLOSE : TypesIcon.EYEOPEN}
              width={px(26.47)}
              height={px(16.87)}
              viewBox="0 0 26.47 18.5"
              fill="#0A84FE"
            />
          </button>
        </>
      )}
    </div>
  );
};

export const AddLocation = ({ onClose }) => {
  const navigate = useNavigate();
  const auth = useSelector(authSelector);
  const [isLoading, setIsLoading] = useState(false);
  const [showHiddenLocations, setShowHiddenLocations] = useState(false);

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

  const hiddenLocations = locations
    ?.filter(item => !item.isVisible)
    .sort((a, b) => a.custmId - b.custmId);
  const visibleLocations = locations
    ?.filter(item => item.isVisible)
    .sort((a, b) => a.custmId - b.custmId);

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
          {visibleLocations?.map(item => (
            <LocationButton
              locations={locations}
              setProfile={setProfile}
              dispatch={dispatch}
              updateProfile={updateProfile}
              key={item.id}
              item={item}
              onClick={() => handleButtonClick(item)}
            />
          ))}

          {showHiddenLocations &&
            hiddenLocations?.map(item => (
              <LocationButton
                dispatch={dispatch}
                locations={locations}
                setProfile={setProfile}
                updateProfile={updateProfile}
                key={item.id}
                item={item}
                onClick={() => handleButtonClick(item)}
              />
            ))}
          {hiddenLocations.length > 0 && (
            <button
              onClick={() => {
                setShowHiddenLocations(value => !value);
              }}
              style={{ marginBottom: px(10) }}
              type="button"
            >
              <Icon
                type={TypesIcon.DOTS}
                width={px(28)}
                height={px(8)}
                viewBox="0 0 28 6"
                className="[&_*]:!fill-[#0A84FE] [&_*]:!stroke-[#0A84FE] "
              />
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default AddLocation;
