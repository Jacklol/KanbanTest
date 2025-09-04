import { Reorder, useDragControls } from 'framer-motion';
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
  onVisibilityChange,
  dragBlockUntilRef,
}) {
  const inputRef = useRef(null);
  const [isEdit, setIsEdit] = useState(false);
  const [inputValue, setInputValue] = useState(item.name);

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

    if (typeof isVisible === 'boolean' && onVisibilityChange) {
      onVisibilityChange(item.id, isVisible);
    }

    await dispatch(
      editLocation({
        name: inputValue,
        locationId: item.id,
        isVisible: isVisible ?? item.isVisible,
        custmId: item.custmId,
      })
    );
  };

  const clickBlocked = () =>
    dragBlockUntilRef?.current && performance.now() < dragBlockUntilRef.current;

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
      {isEdit ? (
        <input
          ref={inputRef}
          autoFocus
          style={{ all: 'unset', height: px(60), paddingLeft: px(18) }}
          value={inputValue}
          onBlur={() => {
            setIsEdit(false);
            handleSubmitEdit();
          }}
          placeholder="Название водоёма (пруда)"
          onChange={e => setInputValue(e.target.value)}
        />
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={e => {
            if (clickBlocked()) {
              e.preventDefault();
              e.stopPropagation();
              return;
            }
            onClick();
          }}
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === ' ') onClick();
          }}
          style={{
            height: px(60),
            display: 'flex',
            alignItems: 'center',
            paddingLeft: px(18),
            WebkitUserSelect: 'none',
            userSelect: 'none',
            WebkitTouchCallout: 'none',
            WebkitTapHighlightColor: 'transparent',
            outline: 'none',
          }}
        >
          {inputValue}
        </div>
      )}

      {!nonEditableFields.includes(item?.name) && (
        <>
          <button type="button" style={{ height: px(60) }} onPointerDown={e => e.stopPropagation()}>
            <Icon
              onClick={e => {
                if (clickBlocked()) {
                  e.preventDefault();
                  e.stopPropagation();
                  return;
                }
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
              if (clickBlocked()) {
                e.preventDefault();
                e.stopPropagation();
                return;
              }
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
  const { item, onDragStart, onDragEnd, lockGlobalScroll, unlockGlobalScroll, dragBlockUntilRef } =
    props;

  const controls = useDragControls();
  const draggingRef = useRef(false);

  return (
    <Reorder.Item
      value={item}
      id={item.id}
      as="div"
      drag="y"
      dragControls={controls}
      whileDrag={{ scale: 1.02, cursor: 'grabbing' }}
      style={{
        touchAction: 'none',
        WebkitUserSelect: 'none',
        userSelect: 'none',
        WebkitTouchCallout: 'none',
        WebkitTapHighlightColor: 'transparent',
      }}
      dragElastic={0.08}
      dragMomentum={false}
      transition={{ type: 'spring', stiffness: 500, damping: 40, mass: 0.6 }}
      onDragStart={e => {
        draggingRef.current = true;
        lockGlobalScroll?.();
        onDragStart?.(e);
      }}
      onDragEnd={e => {
        draggingRef.current = false;

        if (dragBlockUntilRef) {
          dragBlockUntilRef.current = performance.now() + 400;
        }

        unlockGlobalScroll?.();
        onDragEnd?.(e);
      }}
      onPointerUpCapture={e => {
        if (draggingRef.current) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      onClickCapture={e => {
        const blocked =
          draggingRef.current ||
          (dragBlockUntilRef?.current && performance.now() < dragBlockUntilRef.current);
        if (blocked) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      onContextMenu={e => e.preventDefault()}
    >
      <LocationButton {...props} dragBlockUntilRef={dragBlockUntilRef} />
    </Reorder.Item>
  );
});

export const AddLocation = ({ onClose }) => {
  const scrollLockRef = useRef({
    locked: false,
    y: 0,
    preventDefault: null,
    preventKeys: null,
    prev: {},
  });

  const lockGlobalScroll = () => {
    if (scrollLockRef.current.locked) return;

    const y = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;

    const preventDefault = e => e.preventDefault();
    const preventKeys = e => {
      if (
        e.key === 'ArrowUp' ||
        e.key === 'ArrowDown' ||
        e.key === 'PageUp' ||
        e.key === 'PageDown' ||
        e.key === 'Home' ||
        e.key === 'End' ||
        e.key === ' '
      ) {
        e.preventDefault();
      }
    };

    scrollLockRef.current.y = y;
    scrollLockRef.current.preventDefault = preventDefault;
    scrollLockRef.current.preventKeys = preventKeys;
    scrollLockRef.current.prev = {
      bodyOverflow: document.body.style.overflow,
      bodyPosition: document.body.style.position,
      bodyTop: document.body.style.top,
      bodyWidth: document.body.style.width,
      htmlOverscroll: document.documentElement.style.overscrollBehavior,
      htmlTouchAction: document.documentElement.style.touchAction,
    };

    document.documentElement.style.overscrollBehavior = 'none';
    document.documentElement.style.touchAction = 'none';

    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${y}px`;
    document.body.style.width = '100%';

    window.addEventListener('touchmove', preventDefault, { passive: false });
    window.addEventListener('wheel', preventDefault, { passive: false });
    window.addEventListener('keydown', preventKeys, { passive: false });

    scrollLockRef.current.locked = true;
  };

  const unlockGlobalScroll = () => {
    if (!scrollLockRef.current.locked) return;

    const { y, preventDefault, preventKeys, prev } = scrollLockRef.current;

    window.removeEventListener('touchmove', preventDefault);
    window.removeEventListener('wheel', preventDefault);
    window.removeEventListener('keydown', preventKeys);

    document.body.style.overflow = prev.bodyOverflow || '';
    document.body.style.position = prev.bodyPosition || '';
    document.body.style.top = prev.bodyTop || '';
    document.body.style.width = prev.bodyWidth || '';
    document.documentElement.style.overscrollBehavior = prev.htmlOverscroll || '';
    document.documentElement.style.touchAction = prev.htmlTouchAction || '';

    scrollLockRef.current.locked = false;

    window.scrollTo(0, y || 0);
  };

  const navigate = useNavigate();
  const auth = useSelector(authSelector);
  const [isLoading, setIsLoading] = useState(false);
  const [isReordering, setIsReordering] = useState(false);

  const [locationTitle, setLocationTitle] = useState('');
  const dispatch = useDispatch();
  const {
    data: { locations, object },
    updateFunction: updateProfile,
    setData: setProfile,
  } = useProfile();

  const dragBlockUntilRef = useRef(0);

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

  const visibleOrdered = useMemo(
    () =>
      (locations || [])
        .filter(item => item.isVisible)
        .slice()
        .sort((a, b) => a.custmId - b.custmId),
    [locations]
  );

  const lockedItems = useMemo(
    () => visibleOrdered.filter(i => LOCKED_NAMES.includes(i.name)).slice(0, 2),
    [visibleOrdered]
  );

  const reorderableOrdered = useMemo(
    () => visibleOrdered.filter(i => !LOCKED_NAMES.includes(i.name)),
    [visibleOrdered]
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
  };

  const onItemDragEnd = async () => {
    isDraggingRef.current = false;
    await persistNewOrder(reorderList);
  };

  const handleVisibilityChange = (id, nextIsVisible) => {
    if (!nextIsVisible) {
      setReorderList(prev => prev.filter(l => l.id !== id));
    }
  };

  const hiddenLocations = useMemo(
    () => (locations || []).filter(item => !item.isVisible).sort((a, b) => a.custmId - b.custmId),
    [locations]
  );

  return (
    <>
      {(isLoading || isReordering) && <LoaderComponent />}
      <div
        style={{ overflowY: 'auto', height: '100%', paddingBottom: px(30), position: 'relative' }}
      >
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: px(29),
            paddingBottom: px(130),
            pointerEvents: 'auto',
            WebkitTapHighlightColor: 'transparent',
          }}
        />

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
                onClick={() => {
                  setProfile({ selectedLocationId: item?.id });
                  if (onClose) onClose();
                }}
                onVisibilityChange={handleVisibilityChange}
                dragBlockUntilRef={dragBlockUntilRef}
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
                onClick={() => {
                  setProfile({ selectedLocationId: item?.id });
                  if (onClose) onClose();
                }}
                onDragStart={onItemDragStart}
                onDragEnd={onItemDragEnd}
                onVisibilityChange={handleVisibilityChange}
                lockGlobalScroll={lockGlobalScroll}
                unlockGlobalScroll={unlockGlobalScroll}
                dragBlockUntilRef={dragBlockUntilRef}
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
