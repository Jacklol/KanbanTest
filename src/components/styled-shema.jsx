import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import Cropper from 'react-easy-crop';
import { useLocation, useNavigate } from 'react-router';

import getCroppedImg from '../constants/Images';
import { numberPx, px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import { RoundedButton } from './rounded-button';
import { StateContext } from './state-provider';

export const StyledShema = ({
  news,
  images,
  setCroppedImage,
  setTempImg,
  filesSrc,
  setIndex,
  setFilesSrc,
  setInputsData,
}) => {
  const { handleClose, dragControls } = useContext(StateContext);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const cropRef = useRef(null);
  const inputRef = useRef(null);

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [croppedAreaPixels, setcroppedAreaPixels] = useState();

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  // handle Change
  const handleImgChange = e => {
    if (e?.target?.files[0]) {
      if (e.target.files) {
        const { files } = e.target;

        for (let i = 0; i < files.length; i++) {
          const file = files.item(i);

          if (file) {
            /*         if (file.size > maxFileSize) {
              setError('Твои файлы превысили разрешенный размер в 250MB');
              return;
            }
  
            if (!acceptFileType.includes(file.type.split('/')[1])) {
              setError('Твой тип файлов не может быть загружен');
              return;
            } */

            const reader = new FileReader();

            reader.addEventListener('load', ev => {
              setFilesSrc(prevState => ({
                ...prevState,
                [file.name]: String(ev.target?.result) || '',
                url: String(ev.target?.result) || '',
                file,
              }));
            });

            reader.readAsDataURL(file);
          }
        }
      }
    }
  };

  const handleCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setcroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleSave = async event_ => {
    event_.preventDefault();
    setIndex(null);

    const croppedImg = await getCroppedImg(filesSrc?.url, croppedAreaPixels, 0);
    setCroppedImage(croppedImg);

    const blobToBase64 = blob => {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      return new Promise(resolve => {
        reader.onloadend = () => {
          resolve(reader.result);
        };
      });
    };
    if (croppedImg)
      blobToBase64(croppedImg)
        .then(res => {
          setTempImg(res);
        })
        .then(rez => setIndex(images?.length))
        .then(r => setInputsData({ title: '' }));
    handleClose();
  };

  const handleDeletePhoto = () => {
    setCroppedImage();
    setCrop({ x: 0, y: 0 });
    setFilesSrc();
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
              {news ? 'Новости' : 'Карты. Схемы'}
            </p>
          </div>
          <div
            style={{
              width: '320px',
              height: '304px',
            }}
            className="relative overflow-y-scroll bg-[#0A84FE4D]"
          >
            {!filesSrc ? (
              <div
                style={{
                  width: news ? px(320) : px(141),
                  height: news ? px(304) : px(216),
                  borderRadius: px(0),
                }}
                className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2  transform items-center justify-center bg-[#FFFFFF] opacity-30"
              >
                {/* {<img
                  src={schema[index]?.src}
                  alt="cropp"
                  style={{
                    width: px(141),
                    height: px(216),
                    borderRadius: px(0),
                  }}
                />} */}
              </div>
            ) : (
              <div
                style={{
                  width: news ? px(320) : px(141),
                  height: news ? px(304) : px(216),
                  borderRadius: px(0),
                }}
                className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2  transform items-center justify-center bg-[#FFFFFF] opacity-30"
              >
                <Icon type={TypesIcon.RESIZE} viewBox="0 0 70 70" width={px(70)} height={px(70)} />
              </div>
            )}

            <Cropper
              imageRef={cropRef}
              image={filesSrc?.url}
              crop={crop}
              zoom={zoom}
              onCropChange={setCrop}
              onCropComplete={handleCropComplete}
              onZoomChange={setZoom}
              cropShape="rect"
              style={{
                cropAreaStyle: {
                  boxShadow: 'none',
                  background: '#ffffff80',
                  border: 'none',
                  borderRadius: numberPx(0),
                },
              }}
              restrictPosition={false}
              cropSize={{
                width: news ? numberPx(320) : numberPx(141),
                height: news ? numberPx(290) : numberPx(216),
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
              <RoundedButton
                onClick={(e) => {
                  handleSave(e);
                  /* setIndex(); */
                }}
                bgShadow
                disabled={!filesSrc}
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
