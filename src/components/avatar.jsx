import { useRef, useState } from 'react';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import { px } from '../constants/Px';
import Input from './input';
import { useDispatch } from 'react-redux';
import { profileAvatar } from '../actions/profile';
import ImageBlock from './image-block';

export const Avatar = ({ profile }) => {
  const dispatch = useDispatch();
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

  const acceptFileType =
    'image/*,.png,.jpeg,.ico,.gif,.webp,telegram.svg,.psd,.cdr,.raw,.mp4,.mov,.avi,.wmv,.webm,.mkv,.mpeg-2,.pdf,.edoc';
  const ref = null;
  const maxFileSize = 250 * 1024 * 1024;
  const [isClick, setIsClick] = useState('');
  const [error, setError] = useState('');
  const [filesSrc, setFilesSrc] = useState({});

  const onChangeHandler = (event) => {
    if (event.target.files) {
      const { files } = event.target;

      for (let i = 0; i < files.length; i++) {
        const file = files.item(i);

        if (file) {
          if (file.size > maxFileSize) {
            setError('Твои файлы превысили разрешенный размер в 250MB');
            return;
          }

          if (!acceptFileType.includes(file.type.split('/')[1])) {
            setError('Твой тип файлов не может быть загружен');
            return;
          }

          const reader = new FileReader();

          reader.onload = (ev) => {
            setFilesSrc((prevState) => ({
              ...prevState,
              [file.name]: String(ev.target?.result) || '',
            }));

            const formDateFile = new FormData();
            formDateFile.append('files', file);
            formDateFile.append('files', file);
            dispatch(profileAvatar(formDateFile));
          };

          reader.readAsDataURL(file);
        }
      }
    }
  };

  return (
    <div className='global-container z-50 '>
      <main>
        <div
          className='min-h-screen h-auto'
          style={{
            paddingTop: px(2),
          }}
        >
          <p
            className='text-center font-light'
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            Аватар
          </p>
          <div
            className='w-full border-solid border-black border-opacity-30 border-2  flex items-center justify-center'
            style={{
              marginTop: px(12),
              marginBottom: px(10),
              height: px(224),
            }}
          >
            {profile?.avatar?.url ? (
              <img src={`${process.env.REACT_APP_STATIC_URL}${profile?.avatar?.url}`} />
            ) : (
              <Icon
                type={TypesIcon.USERPHOTO}
                viewBox='0 0 40 40'
                width={px(204)}
                height={px(204)}
              />
            )}

            <div
              style={{
                width: px(204),
                height: px(204),
              }}
              className='absolute  rounded-full bg-black opacity-30  z-10000'
            />
          </div>
          <div
            style={{
              paddingRight: px(15),
              paddingLeft: px(15),
            }}
          >
            <div
              className='flex flex-row justify-center items-center'
              style={{
                gap: px(28),
              }}
            >
              <Icon type={TypesIcon.ARROWLEFT} viewBox='0 0 21 14' width={px(21)} height={px(14)} />
              <Icon
                type={TypesIcon.ARROWRIGHT}
                viewBox='0 0 21 14'
                width={px(21)}
                height={px(14)}
              />
            </div>
            <div
              className=' flex flex-row justify-between items-center'
              style={{
                marginTop: px(14),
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
                      ref={ref}
                      id='upload-photo'
                      type='file'
                      multiple
                      onChange={onChangeHandler}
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

            <button
              className='w-full text-white bg-[#0A84FE]'
              style={{
                marginTop: px(10),
                fontSize: px(20),
                lineHeight: px(26),
                height: px(60),
              }}
            >
              Ok
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
