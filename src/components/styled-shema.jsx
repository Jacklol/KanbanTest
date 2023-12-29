import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import Cropper from 'react-easy-crop';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { styledAttachment } from '../constants/Component';
import getCroppedImg from '../constants/Images';
import { numberPx, px } from '../constants/Px';
import { imagesObjectSelector } from '../selectors/get-event';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import { Pagination } from './pagination';
import { RoundedButton } from './rounded-button';
import { StateContext } from './state-provider';

export const StyledShema = ({ index }) => {
  console.log(index, 'index');
  const { dragControls } = useContext(StateContext);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const cropRef = useRef(null);
  const inputRef = useRef(null);
  const [filesSrc, setFilesSrc] = useState();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [croppedAreaPixels, setcroppedAreaPixels] = useState();
  const [disabled, setDisabled] = useState(false);
  const [croppedImage, setCroppedImage] = useState();
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const eventObject = useSelector(imagesObjectSelector);

  // handle Change
  const handleImgChange = event => {
    if (event?.target?.files[0]) {
      if (event.target.files) {
        const { files } = event.target;
        // eslint-disable-next-line no-underscore-dangle
        for (let index = 0; index < files.length; index) {
          const file = files.item(index);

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
  };

  const handleCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setcroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleSave = async event_ => {
    event_.preventDefault();

    try {
      const croppedImg = await getCroppedImg(filesSrc?.url, croppedAreaPixels, 0);

      setCroppedImage(croppedImg);
    } catch (error) {
      console.error(error);
    }

    setDisabled(false);
  };

  const handleDeletePhoto = () => {
    setCroppedImage();
    setCrop({ x: 0, y: 0 });
    setFilesSrc();
    setDisabled(false);
  };

  const handleNavigate = () => {
    navigate('/demand', { state: { prevPath: pathname } });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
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
            className={`'justify-center' flex w-full   items-center`}
          >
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
          </div>
          <div
            style={{
              width: '320px',
              height: '304px',
            }}
            className="relative overflow-y-scroll bg-[#0A84FE4D]  "
            key={index}
          >
            {!filesSrc ? (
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
              <RoundedButton onClick={handleSave} bgShadow disabled={!filesSrc}>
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
              {index === 8 && (
                <RoundedButton onClick={() => {}} bgShadow bgColor="#39CA1C" disabled>
                  <Icon
                    type={TypesIcon.FIRST}
                    viewBox="0 0 8.734 22.859"
                    width={px(8.734)}
                    height={px(22.859)}
                  />
                </RoundedButton>
              )}
              <RoundedButton onClick={() => handleDeletePhoto()} bgShadow disabled={!filesSrc}>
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

export default StyledShema;
