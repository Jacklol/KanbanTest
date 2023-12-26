import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import Cropper from 'react-easy-crop';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
import { getProfile, profileAvatar } from '../actions/profile';
import { styledAttachment } from '../constants/Component';
import getCroppedImg from '../constants/Images';
import { numberPx, px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import Pagination from './pagination';
import RoundedButton from './rounded-button';
import { StateContext } from './state-provider';
import {addAttachment, updateAttachment } from '../actions/attachment';

// Container
export const StyledAttachment = ({ index, data }) => {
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
  const [croppedImage, setCroppedImage] = useState(null);
  const [slideIndex, setslideIndex] = useState(index || 0);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  console.log(data);

  // handle Change
  const handleImgChange = (e) => {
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

            reader.onload = (ev) => {
              setFilesSrc((prevState) => ({
                ...prevState,
                [file.name]: String(ev.target?.result) || '',
                url: String(ev.target?.result) || '',
                file: file,
              }));
            };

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

  //handle save
  const handleSave = async (e) => {
    e.preventDefault();
    // const clearFormDateFile = new FormData();
    // const clear = await getClear(filesSrc?.url, croppedAreaPixels, 0);
    // clearFormDateFile.append('files', clear);
    // clearFormDateFile.append('files', clear);
    // dispatch(profileAvatar(clearFormDateFile));
    try {
      const formDateFile = new FormData();

      const croppedImage = await getCroppedImg(filesSrc?.url, croppedAreaPixels, 0);

      setCroppedImage(croppedImage);

      let id;
      let type;
      if (slideIndex === 0) {
        id = data?.EventAttachment?.filter(item => item.type === 'LOGO')[0]?.id;
        type = 'LOGO';
      } else if (slideIndex === 1) {
        id = data?.EventAttachment?.filter(item => item.type === 'POSTCARD')[0]?.id;
        type = 'POSTCARD';
      } else if (slideIndex === 2) {
        id = data?.EventAttachment?.filter(item => item.type === 'BANNER')[0]?.id;
        type = 'BANNER';
      } else if (slideIndex === 3) {
        id = data?.EventAttachment?.filter(item => item.type === 'GAME')[0]?.id;
        type = 'GAME';
      } else if (slideIndex === 4) {
        id = data?.EventAttachment?.filter(item => item.type === 'RECREATION')[0]?.id;
        type = 'RECREATION';
      } else if (slideIndex === 5) {
        id = data?.EventAttachment?.filter(item => item.type === 'SERVICE')[0]?.id;
        type = 'SERVICE';
      }

      if (id) {
        /* formDateFile.append('files', croppedImage); */
        formDateFile.append('file', croppedImage);
        console.log(formDateFile);
        dispatch(updateAttachment({data: formDateFile, id: id}));
        handleClose();
      } else {
        formDateFile.append('file', croppedImage);
        formDateFile.append('eventId', data?.id);
        formDateFile.append('type', type);
        dispatch(addAttachment(formDateFile));
        handleClose();
      }

      setCroppedImage(null);
      setCrop({ x: 0, y: 0 });
      setFilesSrc(null);
      setCroppedImage(null);
    } catch (e) {
      console.error(e);
    }

    setDisabled(false);
  };

  const handleDeletePhoto = (e) => {
    setCroppedImage(null);
    setCrop({ x: 0, y: 0 });
    setFilesSrc(null);
    setDisabled(false);
  };

  const handleNavigate = () => {
    navigate('/demand', { state: { prevPath: pathname } });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const changeSlideIndexPlus = () => {
    if (slideIndex < 9) {
      setslideIndex(slideIndex + 1);
    }
  };

  const changeSlideIndexMinus = () => {
    if (slideIndex > 0) {
      setslideIndex(slideIndex - 1);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <div className='search'>
        <div
          className='search-container-overflow'
          style={{
            paddingBottom: px(80),
          }}
        >
          <div className='flex flex-column justify-center items-center w-full'>
        <div
          style={{
            padding: `${px(2)} ${px(15)} ${px(12)} ${px(15)} `,
          }}
          className={`flex items-center ${
            slideIndex !== 9 ? 'justify-between' : 'justify-center'
          }  w-full`}
        >
        <div>
          {(slideIndex !== 9 && slideIndex !== 0) && (
            <Icon
              type={TypesIcon.ARROWLEFT}
              viewBox='0 0 21 14'
              width={px(21)}
              height={px(14)}
              className={`${disabled && 'opacity-30'}`}
              onClick={!disabled ? changeSlideIndexMinus : null}
            />
          )}
          </div>
          <div>
            <p
              className={`text-center font-light w-full`}
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
              onPointerDown={(e) => {
                dragControls.start(e);
              }}
            >
              {styledAttachment?.[slideIndex]?.title}
            </p>
          </div>
          {slideIndex !== 9 && (
            <Icon
              type={TypesIcon.ARROWRIGHT}
              viewBox='0 0 21 14'
              width={px(21)}
              height={px(14)}
              className={`${disabled && 'opacity-30'}`}
              onClick={!disabled ? changeSlideIndexPlus : null}
            />
          )}
        </div>
        <div
          style={{
            width: '320px',
            height: '304px',
          }}
          className='relative bg-[#0A84FE4D] overflow-y-scroll  '
          key={slideIndex}
        >
          {!filesSrc ? (
            <div
              style={{
                width: px(styledAttachment?.[slideIndex]?.cropWidth),
                height: px(styledAttachment?.[slideIndex]?.cropHeight),
                borderRadius: px(styledAttachment?.[slideIndex]?.borderRadius),
              }}
              className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform  bg-[#FFFFFF] opacity-30 flex items-center justify-center'
            >
              <Icon type={TypesIcon.RESIZE} viewBox='0 0 70 70' width={px(70)} height={px(70)} />
            </div>
          ) : (
            <div
              style={{
                width: px(styledAttachment?.[slideIndex]?.cropWidth),
                height: px(styledAttachment?.[slideIndex]?.cropHeight),
                borderRadius: px(styledAttachment?.[slideIndex]?.borderRadius),
              }}
              className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform  bg-[#FFFFFF] opacity-30 flex items-center justify-center'
            >
              <img src={data?.EventAttachment[0]?.imageUrl} />
            </div>
          )}

              <Cropper
                key={slideIndex}
                imageRef={cropRef}
                image={filesSrc?.url}
                crop={crop}
                zoom={zoom}
                onCropChange={setCrop}
                onCropComplete={handleCropComplete}
                onZoomChange={setZoom}
                cropShape={slideIndex === 0 ? 'round' : 'rect'}
                style={{
                  cropAreaStyle: {
                    boxShadow: 'none',
                    background: '#ffffff80',
                    border: 'none',
                    borderRadius: numberPx(styledAttachment?.[slideIndex]?.borderRadius),
                  },
                }}
                restrictPosition={false}
                cropSize={{
                  width: numberPx(styledAttachment?.[slideIndex]?.cropWidth),
                  height: numberPx(styledAttachment?.[slideIndex]?.cropHeight),
                }}
                showGrid={false}
              />
            </div>
          </div>
          <div>
            <Pagination size={styledAttachment?.length} activIndex={slideIndex} />
            <>
              <div
                className=' flex flex-row justify-center items-center'
                style={{
                  padding: `${px(0)} ${px(15)}`,
                }}
              >
                <div
                  style={{
                    gap: px(10),
                  }}
                  className='flex items-center'
                >
                  <RoundedButton onClick={handleSave} bgShadow disabled={!filesSrc}>
                    <Icon
                      type={TypesIcon.CONFIRM}
                      viewBox='0 0 19.59 24.806'
                      width={px(19.59)}
                      height={px(50)}
                    />
                  </RoundedButton>

                  <RoundedButton onClick={() => handleNavigate()} bgShadow>
                    <Icon
                      type={TypesIcon.INFO}
                      viewBox='0 0 17 50'
                      width={px(17)}
                      height={px(50)}
                    />
                  </RoundedButton>
                  <label className='flex'>
                    <RoundedButton onClick={() => {}} bgShadow>
                      <Icon
                        fill={'#0A84FE'}
                        type={TypesIcon.GALLERY}
                        viewBox='0 0 26.827 23.512'
                        width={px(26.827)}
                        height={px(23.512)}
                      />
                    </RoundedButton>
                    <input
                      className='overflow-hidden w-0 h-0 leading-0 m-0 p-0 opacity-0'
                      ref={inputRef}
                      id='upload-photo'
                      type='file'
                      accept='image/*'
                      multiple
                      onChange={handleImgChange}
                    />
                  </label>
                  {slideIndex === 9 && (
                    <RoundedButton onClick={() => {}} bgShadow bgColor={'#39CA1C'} disabled>
                      <Icon
                        type={TypesIcon.FIRST}
                        viewBox='0 0 8.734 22.859'
                        width={px(8.734)}
                        height={px(22.859)}
                      />
                    </RoundedButton>
                  )}
                  <RoundedButton onClick={() => handleDeletePhoto()} bgShadow disabled={!filesSrc}>
                    <Icon
                      type={TypesIcon.SMALLBASKET}
                      viewBox='0 0 20.5 25.231'
                      width={px(20.5)}
                      height={px(25.231)}
                    />
                  </RoundedButton>
                </div>
              </div>
            </>
          </div>
        </div>
          </div>
    </>
  );
};

export default StyledAttachment;
