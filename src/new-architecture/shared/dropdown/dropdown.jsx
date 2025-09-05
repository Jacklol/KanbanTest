import { COLORS } from '@colors';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import { useEffect, useMemo, useState } from 'react';

import { Icon } from '../icon';

const DROPDOWN_ITEM_HEIGHT = 60;

export const Dropdown = ({
  items,
  value: defaultValue,
  light,
  onChange,
  onPointerDown,
  visibleItemsCount = 4,
  style,
  placeholder = '',
  opacity,
  open,
  setOpen,
  listStyle,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = open === undefined ? internalOpen : open;
  const [selectedValue, setSelectedValue] = useState(defaultValue);

  const onOpenChange = openValue => {
    if (setOpen) setOpen(openValue);
    else setInternalOpen(openValue);
  };

  const orderedItems = useMemo(() => {
    if (!Array.isArray(items) || items.length === 0) return [];
    const clone = [...items];
    clone.sort((a, b) => {
      const av = typeof a?.value === 'number' ? a.value : Number(a?.value);
      const bv = typeof b?.value === 'number' ? b.value : Number(b?.value);
      const aIsNum = Number.isFinite(av);
      const bIsNum = Number.isFinite(bv);
      if (aIsNum && bIsNum) return av - bv;

      return String(a?.value ?? '').localeCompare(String(b?.value ?? ''));
    });
    return clone;
  }, [items]);

  const selectedItem = useMemo(
    () => orderedItems.find(i => i?.value === selectedValue),
    [selectedValue, orderedItems]
  );

  const filteredItems = useMemo(() => {
    const visible = orderedItems.filter(i => i?.isVisible === undefined || i?.isVisible === true);
    if (!selectedItem) return visible;
    return visible.filter(i => i?.value !== selectedItem?.value);
  }, [orderedItems, selectedItem]);

  useEffect(() => {
    setSelectedValue(defaultValue);
  }, [defaultValue, items]);

  return (
    <div
      onPointerDown={onPointerDown}
      style={{ position: 'relative', paddingTop: style?.paddingTop || px(19), ...style }}
    >
      <div
        className={`${
          light ? 'border-[#ffffff80]' : 'border-black'
        } flex flex-row items-center justify-between border-[1px] border-solid border-opacity-${opacity ?? 30}`}
        onClick={() => onOpenChange(!isOpen)}
        aria-hidden
        style={{ height: px(60), paddingLeft: px(18), paddingRight: px(18) }}
      >
        <p
          className={`font-normal ${light ? 'text-[#ffffff80]' : 'text-black'}`}
          style={{ fontSize: px(20), lineHeight: px(26) }}
        >
          {selectedItem?.label?.length > 0 ? selectedItem?.label : placeholder}
        </p>
        {isOpen === false ? (
          <div className={`${light ? 'text-[#ffffff80]' : 'text-black text-opacity-50'}`}>
            <Icon width={px(8)} height={px(6)} viewBox="0 0 8 6" type={TypesIcon.ARROW_DOWN} />
          </div>
        ) : null}
      </div>

      {isOpen === true && filteredItems.length > 0 ? (
        <div
          className={`w-full ${light ? 'backdrop-blur-md' : null}`}
          style={{
            position: 'absolute',
            zIndex: 3,
            maxHeight: px(DROPDOWN_ITEM_HEIGHT * visibleItemsCount),
            top: px(79),
            overflowY: 'auto',
            ...(light === true ? undefined : { background: COLORS.white }),
            ...listStyle,
          }}
        >
          {filteredItems.map(item => (
            <div
              key={item?.id ?? item?.value ?? item?.label}
              aria-hidden
              className={`${
                light ? 'border-[#ffffff80]' : 'border-black'
              } flex flex-row items-center justify-start border-[1px] border-t-[0px] border-solid border-opacity-30`}
              onClick={() => {
                setSelectedValue(item?.value);
                if (onChange) onChange(item?.value);
                onOpenChange(false);
              }}
              style={{
                height: px(DROPDOWN_ITEM_HEIGHT),
                paddingLeft: px(18),
                paddingRight: px(18),
              }}
            >
              <p
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  overflow: 'hidden',
                  display: '-webkit-box',
                  WebkitBoxOrient: 'vertical',
                  WebkitLineClamp: 1,
                  textOverflow: 'ellipsis',
                  whiteSpace: 'normal',
                }}
                className={`font-normal ${light ? 'text-[#ffffff80]' : 'text-black'}`}
              >
                {item?.label}
              </p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default Dropdown;
