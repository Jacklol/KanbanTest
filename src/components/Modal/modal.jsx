import { removeModal } from '@/actions/modal';
import { useAppDispatch } from '@/store';
import React, { useCallback, useRef } from 'react';
import { useSelector } from 'react-redux';
import { selectModals } from '@/selectors/modals';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { useOutSideClick } from '@/hooks/useOutSideClick';
import { px } from '../../constants/Px';
import { useNavigate } from 'react-router';

export const Modal = ({ id, onClose, data, path }) => {
  const modals = useSelector(selectModals);
  const navigate = useNavigate();
  const ref = useRef(null);

  const dispatch = useAppDispatch();

  useLockBodyScroll();

  const handleOutSideClick = useCallback(
    (event) => {
      if (!ref.current?.contains(event.target)) {
        if (onClose) {
          onClose();
        }
        dispatch(removeModal(id));
      }
    },
    [dispatch, modals, onClose],
  );

  useOutSideClick(ref, handleOutSideClick);

  const handleClose = useCallback(() => {
    if (onClose) {
      onClose();
    }

    dispatch(removeModal(id));
  }, [dispatch, id, onClose]);

  const redirect = (path) => {
    navigate(path);
  };

  return (
    <div
      className={`fixed top-0 left-0 right-0 bottom-0 flex justify-center items-center z-[100] `}
      onClick={data?.onClickButtonClose}
      style={{
        background: 'rgba(0, 0, 0, 0.5)',
      }}
      ref={ref}
    >
      <div
        className='bg-[white] grid grid-rows-[3fr_1fr] '
        style={{
          width: px(290),
          height: px(184),
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {data?.title && (
          <p
            className='text-center font-[400] self-center'
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              padding: `${px(17)} ${px(30)} ${px(17)} ${px(30)}`,
            }}
          >
            {data?.title}
          </p>
        )}

        <div className='flex flex-row'>
          {data?.buttonLeftText && (
            <button
              className={`w-full  ${
                data?.single && 'text-[#0A84FE]'
              }    border-solid border-[#dddddd] border-[1px] font-[400] bg-[#ffff] flex items-center justify-center cursor-pointer`}
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                padding: ` 0 ${px(15)}`,
                height: px(50),
              }}
              onClick={() => {
                handleClose();
                path && redirect(path);
              }}
            >
              {data?.buttonLeftText}
            </button>
          )}
          {data?.buttonRightText && (
            <button
              className={`w-full ${
                data?.single && 'text-[#0A84FE]'
              }  border-solid border-[#dddddd] border-[1px] font-[400] bg-[#ffff] flex items-center justify-center cursor-pointer`}
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                padding: ` 0 ${px(15)}`,
                height: px(50),
              }}
              onClick={data?.onClickButtonSubmit}
            >
              {data?.buttonRightText}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
