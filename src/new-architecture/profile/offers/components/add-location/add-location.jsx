import { Reorder } from 'framer-motion';
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { editLocation } from '@/actions/location/thunks/edit-location';
import { showLocations } from '@/api/location';
import { Icon } from '@/new-architecture/shared';
import TypesIcon from '@/types/TypesIcon';

import { createLocation } from '../../../../../actions/location/thunks';
import { LoaderComponent } from '../../../../../components';
import { StyledInput } from '../../../../../components/styled-input';
import { px } from '../../../../../constants/Px';
import { authSelector } from '../../../../../selectors/auth';
import { useProfile } from '../../../hooks';

const LOCKED_NAMES = ['Общая территория', 'Услуги'];

const LocationButton = memo(function LocationButton({
  item,
  onClick,
  dispatch,
  setProfile,
  locations,
  dragBlockUntil,
}) {
  const inputRef = useRef(null);
  const [isEdit, setIsEdit] = useState(false);
  const [inputValue, setInputValue] = useState(item.name);
  const pressStartAtRef = useRef(0);

  useEffect(() => {
    if (isEdit) inputRef.current?.focus();
  }, [isEdit]);

  const nonEditableFields = LOCKED_NAMES;

  const handleSubmitEdit = async isVisible => {
    setProfile({
      locations: locations.map(loc =>
        loc?.id === item?.id
          ? { ...item, isVisible: isVisible ?? item.isVisible, name: inputValue }
          : loc
      ),
    });
    await dispatch(
      editLocation({
        name: inputValue,
        locationId: item.id,
        isVisible: isVisible ?? item.isVisible,
        custmId: item.custmId,
      })
    );
  };

  const markPressStart = () => {
    pressStartAtRef.current = Date.now();
  };

  const handleCardClick = () => {
    const now = Date.now();
    if (now < dragBlockUntil) return;
    if (isEdit) return;
    const duration = now - (pressStartAtRef.current || now);
    if (duration <= 220) onClick();
  };

  return (
    <div
      className="location-button"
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
        cursor: 'grab',
      }}
    >
      <input
        ref={inputRef}
        autoFocus={isEdit}
        style={{
          all: 'unset',
          height: px(60),
          paddingLeft: px(18),
        }}
        value={inputValue}
        readOnly={!isEdit}
        onPointerDown={markPressStart}
        onMouseDown={markPressStart}
        onTouchStart={markPressStart}
        onClick={handleCardClick}
        onBlur={() => {
          setIsEdit(false);
          handleSubmitEdit();
        }}
        placeholder="Название водоёма (пруда)"
        onChange={e => setInputValue(e.target.value)}
      />

      {!nonEditableFields.includes(item?.name) && (
        <>
          <button type="button" style={{ height: px(60) }} onPointerDown={e => e.stopPropagation()}>
            <Icon
              onClick={e => {
                e.stopPropagation();
                flushSync(() => setIsEdit(true));
                setTimeout(() => inputRef.current?.focus(), 0);
              }}
              type={TypesIcon.PENSIL}
              width={px(18.51)}
              height={px(23.873)}
              viewBox="0 0 18.51 23.873"
              fill="#0A84FE"
            />
          </button>
          <button
            onPointerDown={e => e.stopPropagation()}
            onClick={e => {
              e.stopPropagation();
              handleSubmitEdit(!item?.isVisible);
            }}
            style={{ color: '#0A84FE', height: px(60) }}
            type="button"
          >
            <Icon
              type={TypesIcon.EYE_CLOSE}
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
});

const ReorderLocationItem = memo(function ReorderLocationItem(props) {
  const { item, onDragStart, onDragEnd } = props;
  return (
    <Reorder.Item
      value={item}
      id={item.id}
      as="div"
      drag="y"
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      whileDrag={{ scale: 1.02 }}
      style={{ touchAction: 'none' }}
      dragElastic={0.08}
      dragMomentum={false}
      transition={{ type: 'spring', stiffness: 500, damping: 40, mass: 0.6 }}
    >
      <LocationButton {...props} />
    </Reorder.Item>
  );
});

export const AddLocation = ({ onClose }) => {
  const navigate = useNavigate();
  const auth = useSelector(authSelector);
  const [isLoading, setIsLoading] = useState(false);
  const [isReordering, setIsReordering] = useState(false);

  const [locationTitle, setLocationTitle] = useState('');
  const [dragBlockUntil, setDragBlockUntil] = useState(0);

  const dispatch = useDispatch();
  const {
    data: { locations, object },
    updateFunction: updateProfile,
    setData: setProfile,
  } = useProfile();

  const [reorderList, setReorderList] = useState([]);
  const beforeDragOrderRef = useRef([]);
  const isDraggingRef = useRef(false);
  const prevAllLocationsRef = useRef([]);

  const changeLocationTitle = e => setLocationTitle(e.target.value);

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

  const orderedLocations = useMemo(() => {
    const base = (locations || []).some(l => !l.isVisible)
      ? locations || []
      : (locations || []).filter(item => item.isVisible);
    return base.slice().sort((a, b) => a.custmId - b.custmId);
  }, [locations]);

  const lockedItems = useMemo(
    () => orderedLocations.filter(i => LOCKED_NAMES.includes(i.name)).slice(0, 2),
    [orderedLocations]
  );

  const reorderableOrdered = useMemo(
    () => orderedLocations.filter(i => !LOCKED_NAMES.includes(i.name)),
    [orderedLocations]
  );

  useEffect(() => {
    if (isDraggingRef.current) return;
    setReorderList(prev => {
      if (
        prev.length === reorderableOrdered.length &&
        prev.every(
          (x, i) =>
            x.id === reorderableOrdered[i]?.id && x.custmId === reorderableOrdered[i]?.custmId
        )
      ) {
        return prev;
      }
      return reorderableOrdered;
    });
  }, [reorderableOrdered]);

  const toggleHidden = async () => {
    const prevLocs = locations;
    setProfile({
      locations: (locations || []).map(loc => ({ ...loc, isVisible: true })),
    });
    try {
      await showLocations({ eventId: object?.id });
    } catch (error) {
      setProfile({ locations: prevLocs });
    }
  };

  const persistNewOrder = async newList => {
    const lockedSorted = lockedItems.slice().sort((a, b) => a.custmId - b.custmId);
    const newPos = new Map();
    lockedSorted.forEach((loc, idx) => newPos.set(loc.id, idx + 1));
    newList.forEach((loc, idx) => newPos.set(loc.id, lockedSorted.length + idx + 1));

    const nextAll = (locations || []).map(loc =>
      newPos.has(loc.id) ? { ...loc, custmId: newPos.get(loc.id) } : loc
    );

    const prevPos = new Map((locations || []).map(l => [l.id, l.custmId]));
    const changedIds = Array.from(newPos.keys()).filter(id => prevPos.get(id) !== newPos.get(id));
    if (changedIds.length === 0) return;

    prevAllLocationsRef.current = locations;
    setProfile({ locations: nextAll });
    setIsReordering(true);

    try {
      await Promise.all(
        changedIds.map(id => {
          const loc = nextAll.find(l => l.id === id);
          return dispatch(
            editLocation({
              locationId: loc.id,
              name: loc.name,
              isVisible: loc.isVisible,
              custmId: loc.custmId,
            })
          );
        })
      );
    } catch (err) {
      setProfile({ locations: prevAllLocationsRef.current });
    } finally {
      setIsReordering(false);
    }
  };

  const onItemDragStart = () => {
    isDraggingRef.current = true;
    beforeDragOrderRef.current = (reorderList || []).map(l => l.id);
    setDragBlockUntil(Date.now() + 60 * 1000);
  };

  const onItemDragEnd = async () => {
    isDraggingRef.current = false;
    await persistNewOrder(reorderList);
    const now = Date.now();
    setDragBlockUntil(now + 350);
    setTimeout(() => setDragBlockUntil(0), 400);
  };

  const hiddenLocations = useMemo(
    () => (locations || []).filter(item => !item.isVisible).sort((a, b) => a.custmId - b.custmId),
    [locations]
  );

  return (
    <>
      {(isLoading || isReordering) && <LoaderComponent />}
      <div style={{ overflowY: 'auto', height: '100%', paddingBottom: px(30) }}>
        <p className="mb-[20px] text-center" style={{ paddingTop: px(5), marginBottom: px(30) }}>
          Предложения
        </p>
        <div className="container">
          <p style={{ fontSize: px(32), lineHeight: px(43) }}>Создать локацию</p>
          <p style={{ fontSize: px(15), lineHeight: px(20), marginBottom: px(48) }}>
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

          {lockedItems.map(item => (
            <div key={item.id}>
              <LocationButton
                item={item}
                locations={locations}
                setProfile={setProfile}
                dispatch={dispatch}
                onClick={() => handleButtonClick(item)}
                dragBlockUntil={dragBlockUntil}
              />
            </div>
          ))}

          <Reorder.Group
            axis="y"
            values={reorderList}
            onReorder={setReorderList}
            as="div"
            style={{ display: 'grid' }}
          >
            {(reorderList || []).map(item => (
              <ReorderLocationItem
                key={item.id}
                item={item}
                locations={locations}
                setProfile={setProfile}
                dispatch={dispatch}
                onClick={() => handleButtonClick(item)}
                onDragStart={onItemDragStart}
                onDragEnd={onItemDragEnd}
                dragBlockUntil={dragBlockUntil}
              />
            ))}
          </Reorder.Group>

          {hiddenLocations.length > 0 && (
            <button onClick={toggleHidden} style={{ marginBottom: px(10) }} type="button">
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
