import { ClosePopupLine } from '@assets/svgs/close-popup-line';
import { StateContext } from '@components/state-provider';
import { px } from '@utils';
import React, { useContext, useMemo } from 'react';

import { useObject } from '@/new-architecture/object/hooks';

export const ObjectOffersModalHeader = ({ title, onPointerDown }) => {
  const {
    data: { object },
  } = useObject();

  const logoUrl = useMemo(
    () => object?.EventAttachment?.find(item => item.type === 'LOGO')?.imageUrl,
    [object],
  );

  const { dragControls } = useContext(StateContext);

  return (
    <>
      <ClosePopupLine
        style={{ height: 0, paddingTop: px(10), paddingBottom: 0, backgroundColor: 'transparent' }}
        onPointerDown={onPointerDown}
      />
      <div className="flex flex-col justify-center" onPointerDown={onPointerDown}>
        <div
          className="flex flex-row content-center items-center justify-between"
          style={{
            maxHeight: px(60),
            width: '100%',
            paddingRight: px(15),
            paddingBottom: px(5),
            paddingLeft: px(15),
            borderColor: '#707070',
            backgroundColor: 'white',
          }}
        >
          {logoUrl?.length > 0 ? (
            <button
              type="button"
              className="shadow-md"
              style={{
                width: px(45),
                height: px(45),
                borderRadius: px(15),
                overflow: 'hidden',
              }}
            >
              <img
                src={`${import.meta.env.VITE_REACT_APP_STATIC_URL}${logoUrl}`}
                alt="object-alt"
                style={{ objectFit: 'cover', width: px(45), height: px(45) }}
              />
            </button>
          ) : (
            <div
              style={{
                width: px(45),
                height: px(45),
              }}
            />
          )}
          <p
            style={{ marginTop: px(7), fontSize: px(20), lineHeight: px(26) }}
            className="text-center font-light"
            onPointerDown={event => {
              dragControls.start(event);
            }}
          >
            {typeof title === 'string' ? title : ''}
          </p>
          <div style={{ width: px(45), height: px(45) }} />
        </div>
        <hr className="w-full text-[#000] opacity-30" />
      </div>
    </>
  );
};
