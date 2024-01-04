/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable unicorn/no-null */
import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import Cropper from 'react-easy-crop';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { addAttachment, deleteAttachment, updateAttachment } from '../actions/attachment';
import { getEvent } from '../actions/event';
import { styledAttachment } from '../constants/Component';
import getCroppedImg from '../constants/Images';
import { numberPx, px } from '../constants/Px';
import { imagesObjectSelector } from '../selectors/get-event';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import { Pagination } from './pagination';
import { RoundedButton } from './rounded-button';
import { StateContext } from './state-provider';

export const StyledAttachment = ({ index, data, setIndex }) => {
  const { handleClose, dragControls } = useContext(StateContext);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cropRef = useRef(null);
  const inputRef = useRef(null);
  const [filesSrc, setFilesSrc] = useState(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [croppedAreaPixels, setcroppedAreaPixels] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [disabledConfirm, setDisabledConfirm] = useState(true);
  const [slideIndex, setslideIndex] = useState(index || 0);
  const [croppedImage, setCroppedImage] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const eventObject = useSelector(imagesObjectSelector);

  // handle Change
  const handleImgChange = event => {
    if (event?.target?.files[0]) {
      if (event.target.files) {
        const { files } = event.target;
        // eslint-disable-next-line no-underscore-dangle, no-plusplus
        for (let index_ = 0; index_ < files.length; index_++) {
          const file = files.item(index_);

          if (file) {
            const reader = new FileReader();

            reader.addEventListener('load', event_ => {
              setFilesSrc(previousState => ({
                ...previousState,
                [file.name]: String(event_.target?.result) || '',
                url: String(event_.target?.result) || '',
                file,
              }));
            });

            reader.readAsDataURL(file);
          }
        }
      }
    }
    setDisabled(true);
    setDisabledConfirm(false);
  };

  const handleCropComplete = useCallback((croppedArea, croppedAreaPix) => {
    setcroppedAreaPixels(croppedAreaPix);
  }, []);

  const handleSave = async event_ => {
    event_.preventDefault();

    try {
      const formDateFile = new FormData();

      const croppedImg = await getCroppedImg(filesSrc?.url, croppedAreaPixels, 0);

      setCroppedImage(croppedImg);

      let id;
      let type;
      // eslint-disable-next-line unicorn/prefer-switch
      if (index === 0) {
        id = data?.EventAttachment?.filter(item => item.type === 'LOGO')[0]?.id;
        type = 'LOGO';
      } else if (index === 1) {
        id = data?.EventAttachment?.filter(item => item.type === 'POSTCARD')[0]?.id;
        type = 'POSTCARD';
      } else if (index === 2) {
        id = data?.EventAttachment?.filter(item => item.type === 'BANNER')[0]?.id;
        type = 'BANNER';
      } else if (index === 3) {
        id = data?.EventAttachment?.filter(item => item.type === 'GAME')[0]?.id;
        type = 'GAME';
      } else if (index === 4) {
        id = data?.EventAttachment?.filter(item => item.type === 'RECREATION')[0]?.id;
        type = 'RECREATION';
      } else if (index === 5) {
        id = data?.EventAttachment?.filter(item => item.type === 'SERVICE')[0]?.id;
        type = 'SERVICE';
      }

      if (id) {
        /* formDateFile.append('files', croppedImage); */
        const upd = async () => {
          await formDateFile.append('file', croppedImg);
          await dispatch(updateAttachment({ data: formDateFile, id }));
        };
        await upd();
        dispatch(getEvent({ id: data?.id }));
        handleClose();
      } else {
        const add = async () => {
          await formDateFile.append('file', croppedImg);
          await formDateFile.append('eventId', data?.id);
          await formDateFile.append('type', type);
          await dispatch(addAttachment(formDateFile));
        };
        await add();
        dispatch(getEvent({ id: data?.id }));
        handleClose();
      }

      setCroppedImage(null);
      setCrop({ x: 0, y: 0 });
      setFilesSrc(null);
      setCroppedImage(null);
    } catch (error) {
      console.error(error);
    }

    setDisabled(false);
  };

  const handleDeletePhoto = () => {
    setCroppedImage(null);
    setCrop({ x: 0, y: 0 });
    setFilesSrc(null);
    setDisabled(false);
    /* let id;
    if (index === 0) {
      id = data?.EventAttachment?.filter(item => item.type === 'LOGO')[0]?.id;
    } else if (index === 1) {
      id = data?.EventAttachment?.filter(item => item.type === 'POSTCARD')[0]?.id;
    } else if (index === 2) {
      id = data?.EventAttachment?.filter(item => item.type === 'BANNER')[0]?.id;
    } else if (index === 3) {
      id = data?.EventAttachment?.filter(item => item.type === 'GAME')[0]?.id;
    } else if (index === 4) {
      id = data?.EventAttachment?.filter(item => item.type === 'RECREATION')[0]?.id;
    } else if (index === 5) {
      id = data?.EventAttachment?.filter(item => item.type === 'SERVICE')[0]?.id;
    }
    await dispatch(deleteAttachment({ id }));
    dispatch(getEvent({ id: data?.id })); */
  };

  const handleNavigate = () => {
    navigate('/demand', { state: { prevPath: pathname } });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const changeSlideIndexPlus = () => {
    if (index < 5) {
      setIndex(index + 1);
    }
  };

  const changeSlideIndexMinus = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      setIndex(index);
    };
  }, []);

  return (
    <div className="search">
      <div
        className="search-container-overflow"
        style={{
          paddingBottom: px(80),
        }}
      >
        <div className="flex-column flex w-full items-center justify-center">
          <div
            style={{
              padding: `${px(2)} ${px(15)} ${px(12)} ${px(15)} `,
            }}
            className={`flex items-center ${
              'justify-between'
            }  w-full`}
          >
            <div>
              {index !== 0 && (
                <Icon
                  type={TypesIcon.ARROWLEFT}
                  viewBox="0 0 21 14"
                  width={px(21)}
                  height={px(14)}
                  className={`${disabled && 'opacity-30'}`}
                  onClick={disabled ? null : changeSlideIndexMinus}
                />
              )}
            </div>
            <div>
              <p
                className="w-full text-center font-light"
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
                onPointerDown={event_ => {
                  dragControls.start(event_);
                }}
              >
                {styledAttachment?.[index]?.title}
              </p>
            </div>
            {index !== 5 ? (
              <Icon
                type={TypesIcon.ARROWRIGHT}
                viewBox="0 0 21 14"
                width={px(21)}
                height={px(14)}
                className={`${disabled && 'opacity-30'}`}
                onClick={disabled ? null : changeSlideIndexPlus}
              />
            ) : (
              <div style={{ width: px(21) }}></div>
            )}
          </div>
          <div
            style={{
              width: '320px',
              height: '304px',
            }}
            className="relative overflow-y-scroll bg-[#0A84FE4D]  "
            key={index}
          >
            {!filesSrc && !eventObject[index]?.src ? (
              <div
                style={{
                  width: px(styledAttachment?.[index]?.cropWidth),
                  height: px(styledAttachment?.[index]?.cropHeight),
                  borderRadius: px(styledAttachment?.[index]?.borderRadius),
                }}
                className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2  transform items-center justify-center bg-[#FFFFFF] opacity-30"
              >
                <Icon type={TypesIcon.RESIZE} viewBox="0 0 70 70" width={px(70)} height={px(70)} />
              </div>
            ) : (
              <div
                style={{
                  width: px(styledAttachment?.[index]?.cropWidth),
                  height: px(styledAttachment?.[index]?.cropHeight),
                  borderRadius: px(styledAttachment?.[index]?.borderRadius),
                }}
                className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2  transform items-center justify-center bg-[#FFFFFF] opacity-30"
              >
                <img
                  src={eventObject[index]?.src}
                  alt="cropp"
                  style={{
                    width: px(styledAttachment?.[index]?.cropWidth),
                    height: px(styledAttachment?.[index]?.cropHeight),
                    borderRadius: px(styledAttachment?.[index]?.borderRadius),
                  }}
                />
              </div>
            )}

            <Cropper
              key={index}
              imageRef={cropRef}
              image={filesSrc?.url}
              crop={crop}
              zoom={zoom}
              onCropChange={setCrop}
              onCropComplete={handleCropComplete}
              onZoomChange={setZoom}
              cropShape={index === 0 ? 'round' : 'rect'}
              style={{
                cropAreaStyle: {
                  boxShadow: 'none',
                  background: '#ffffff80',
                  border: 'none',
                  borderRadius: numberPx(styledAttachment?.[index]?.borderRadius),
                },
              }}
              restrictPosition={false}
              cropSize={{
                width: numberPx(styledAttachment?.[index]?.cropWidth),
                height: numberPx(styledAttachment?.[index]?.cropHeight),
              }}
              showGrid={false}
            />
          </div>
        </div>
        <div>
          <Pagination size={styledAttachment?.length} activIndex={index} />
          <div
            className=" flex flex-row items-center justify-center"
            style={{
              padding: `${px(0)} ${px(15)}`,
            }}
          >
            <div
              style={{
                gap: px(10),
              }}
              className="flex items-center"
            >
              <RoundedButton
                onClick={event => {
                  setDisabledConfirm(true);
                  handleSave(event);
                }}
                bgShadow
                disabled={!filesSrc || disabledConfirm}
              >
                <Icon
                  type={TypesIcon.CONFIRM}
                  viewBox="0 0 19.59 24.806"
                  width={px(19.59)}
                  height={px(50)}
                />
              </RoundedButton>

              <RoundedButton onClick={() => handleNavigate()} bgShadow>
                <Icon type={TypesIcon.INFO} viewBox="0 0 17 50" width={px(17)} height={px(50)} />
              </RoundedButton>
              <label className="flex">
                <RoundedButton onClick={() => {}} bgShadow>
                  <Icon
                    fill="#0A84FE"
                    type={TypesIcon.GALLERY}
                    viewBox="0 0 26.827 23.512"
                    width={px(26.827)}
                    height={px(23.512)}
                  />
                </RoundedButton>
                <input
                  className="leading-0 m-0 h-0 w-0 overflow-hidden p-0 opacity-0"
                  ref={inputRef}
                  id="upload-photo"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImgChange}
                />
              </label>
              {index === 5 && (
                <RoundedButton onClick={() => {}} bgShadow bgColor="#39CA1C" disabled>
                  <Icon
                    type={TypesIcon.FIRST}
                    viewBox="0 0 8.734 22.859"
                    width={px(8.734)}
                    height={px(22.859)}
                  />
                </RoundedButton>
              )}
              <RoundedButton onClick={() => handleDeletePhoto()} bgShadow>
                <Icon
                  type={TypesIcon.SMALLBASKET}
                  viewBox="0 0 20.5 25.231"
                  width={px(20.5)}
                  height={px(25.231)}
                />
              </RoundedButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyledAttachment;
