import { useContext, useRef, useState } from 'react';
import AvatarEditor from 'react-avatar-editor';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import Button from './button';
import { getProfile, profileAvatar } from '../actions/profile';
import { useDispatch } from 'react-redux';
import { DataURIToBlob } from '../constants/DataURIToBlob';
import { StateContext } from './state-provider';

const data = [
  {
    id: 2,
    title: 'Выбрать',
    icon: 'GALLERY',
    iconWidth: '26.83',
    iconHeight: '23.51',
    viewBow: '0 0 26.827 23.512',
  },
  {
    id: 3,
    title: 'Удалить',
    icon: 'BIGBASKET',
    iconWidth: '20.5',
    iconHeight: '25.23',
    viewBow: '0 0 20.761 27.868',
  },
];

// Container
export const StyledAvatar = ({ handleClose }) => {
  const { dragControls } = useContext(StateContext);
  const dispatch = useDispatch();
  const cropRef = useRef(null);
  const inputRef = useRef(null);
  const [isClick, setIsClick] = useState('');
  const [filesSrc, setFilesSrc] = useState({});


  const [slideValue, setSlideValue] = useState(1);
  const [isImage, setIsImage] = useState(false);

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
  };

  //handle save
  const handleSave = async () => {
    if (cropRef.current !== null) {
      const formDateFile = new FormData();
      formDateFile.append('files', filesSrc?.file);
      const dataUrl = cropRef.current.getImage().toDataURL();
      const file = DataURIToBlob(dataUrl)
      formDateFile.append('files', file, 'image.png');
      dispatch(profileAvatar(formDateFile));
      dispatch(getProfile())
      handleClose()
    }
  };

  const handleSize = () => {
    setSlideValue(slideValue + 0.1);
  };

  const handleReSize = () => {
    if (slideValue > 0.1) setSlideValue(slideValue - 0.1);
  };

  const handleAvatar = () => {
    setIsImage(true);
  };

  const handleDeletePhoto = (e) => {
    setIsImage(false);
    setSlideValue(1);
    setFilesSrc({});
  };

  return (
    <>
      <div className='flex flex-column justify-center items-center w-full'>
        <p
          className={`text-center font-light border-b-[1px]  border-solid border-[#030303]   w-full border-opacity-30`}
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            paddingTop: px(2),
            paddingBottom: px(13),
          }}
          onPointerDown={(e) => {
              dragControls.start(e);
            }}
        >
          Аватар
        </p>
        <div className='relative  '>
          {!filesSrc?.url && !isImage && (
            <div style={{height:px(204),width:px(204),top:px(10),left:px(58)}} className='flex justify-center items-center absolute  rounded-[50%] border-black border-solid border-[1px]'><Icon
              type={TypesIcon.AVATARCAMERA}
              viewBox='0 0 80.723 65.533'
              width={px(80.723)}
              height={px(65.533)}
              fill={'#707070'}
            /></div>
          )}
          {filesSrc?.url && !isImage && (
            <div
              className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'
              style={{
                position: 'absolute',
                width: px(204),
                height: px(204),
                borderRadius: px(204),
                backgroundColor: '#000000',
                opacity: '0.3',
              }}
            />
          )}
          <div
            style={{
              marginTop: isImage && px(10),
              marginBottom: isImage && px(10),
            }}
          >
            <AvatarEditor
              ref={cropRef}
              image={filesSrc?.url}
              style={{
                width: px(!isImage ? 320 : 204),
                height: px(!isImage ? 224 : 204),
                borderRadius: isImage && px(204),
                border: px(204),
              }}
              color={[0, 0, 0, 0]}
              border={0}
              scale={slideValue}
              rotate={0}
              borderRadius={300}
              disableBoundaryChecks
            />
          </div>
        </div>
      </div>
      <div>
        {!isImage && (
          <>
            <div
              className='flex flex-row justify-center items-center border-t-[1px]  border-solid border-[#030303] border-opacity-30'
              style={{
                gap: px(28),
                paddingTop: px(13),
                paddingBottom: px(10),
              }}
            >
              <Icon
                onClick={handleReSize}
                type={TypesIcon.ARROWLEFT}
                viewBox='0 0 21 14'
                width={px(21)}
                height={px(14)}
              />
              <Icon
                type={TypesIcon.ARROWRIGHT}
                onClick={handleSize}
                viewBox='0 0 21 14'
                width={px(21)}
                height={px(14)}
              />
            </div>
            <div
              className=' flex flex-row justify-between items-center'
              style={{
                padding: `${px(0)} ${px(15)}`,
              }}
            >
              {data.map((item) =>
                item.id == 2 ? (
                  <label
                    className='flex flex-column justify-center items-center'
                    onClick={() => {
                      setIsClick(item.id);
                    }}
                  >
                    <Icon
                      fill={item.id == isClick ? '#39CA1C' : 'black'}
                      type={TypesIcon[item.icon]}
                      viewBox={item.viewBow}
                      width={px(item.iconWidth)}
                      height={px(item.iconHeight)}
                    />
                    <p
                      style={{
                        fontSize: px(15),
                        lineHeight: px(15),
                        paddingTop: px(2),
                      }}
                      className={`font-normal ${
                        item.id == isClick ? 'text-[#39CA1C]' : 'text-[black]'
                      }`}
                    >
                      {item.title}
                    </p>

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
                ) : (
                  <button
                    className='flex flex-column justify-center items-center'
                    onClick={() => {
                      setIsClick(item.id);
                    }}
                  >
                    <Icon
                      fill={item.id == isClick ? '#39CA1C' : 'black'}
                      type={TypesIcon[item.icon]}
                      viewBox={item.viewBow}
                      width={px(item.iconWidth)}
                      height={px(item.iconHeight)}
                      onClick={(e) => handleDeletePhoto(e)}
                    />
                    <p
                      style={{
                        fontSize: px(15),
                        lineHeight: px(15),
                        paddingTop: px(2),
                      }}
                      className={`font-normal ${
                        item.id == isClick ? 'text-[#39CA1C]' : 'text-[black]'
                      }`}
                    >
                      {item.title}
                    </p>
                  </button>
                ),
              )}
            </div>
            {filesSrc?.url && !isImage && (
              <div
                style={{
                  padding: ` ${px(10)} ${px(15)} ${px(0)} ${px(15)}`,
                }}
              >
                <Button
                  className='w-full  border-solid border-[#dddddd] border-[1px] flex items-center justify-center cursor-pointer'
                  fontSize={20}
                  lineHeight={26}
                  height={60}
                  borderRadius={0}
                  onClick={handleAvatar}
                >
                  Ок
                </Button>
              </div>
            )}
          </>
        )}
        {filesSrc?.url && isImage && (
          <div
            style={{
              padding: ` ${px(0)} ${px(15)}`,
              marginTop: px(88),
            }}
          >
            <div
              style={{
                gap: px(10),
              }}
              className='flex flex-row'
            >
              <Button
                className='w-full  flex items-center justify-center cursor-pointer'
                bgColor={'#fff'}
                color={'#030303'}
                fontSize={20}
                lineHeight={26}
                height={60}
                borderRadius={0}
                onClick={(e) => handleDeletePhoto(e)}
              >
                Отмена
              </Button>
              <Button
                type='submit'
                className='border-solid border-[#dddddd] border-[1px] w-full '
                fontSize={20}
                lineHeight={26}
                height={60}
                borderRadius={0}
                onClick={handleSave}
              >
                Утвердить
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default StyledAvatar;
