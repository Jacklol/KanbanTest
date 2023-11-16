import { useRef, useState } from 'react';
import AvatarEditor from 'react-avatar-editor';
import { numberPx, px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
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
export const StyledAvatar = () => {
  const [isClick, setIsClick] = useState('');
  // image src
  const [src, setSrc] = useState(null);

  // preview
  const [preview, setPreview] = useState(null);

  // modal state
  const [modalOpen, setModalOpen] = useState(false);

  // ref to control input element
  const inputRef = useRef(null);

  // handle Click
  const handleInputClick = (e) => {
    e.preventDefault();
    inputRef.current.click();
  };
  // handle Change
  const handleImgChange = (e) => {
    setSrc(URL.createObjectURL(e.target.files[0]));
    setModalOpen(true);
  };

  const [slideValue, setSlideValue] = useState(1);

  const cropRef = useRef(null);

  //handle save
  const handleSave = async () => {
    if (cropRef) {
      const dataUrl = cropRef.current.getImage().toDataURL();
      const result = await fetch(dataUrl);
      const blob = await result.blob();
      setPreview(URL.createObjectURL(blob));
      setModalOpen(false);
    }
  };
  const [isImage, setIsImage] = useState(false);

  const handleSize = () => {

    setSlideValue(slideValue+0.1)
  };

  const handleReSize = () => {
    if(slideValue>0.1)
    setSlideValue(slideValue-0.1)
  };

    
  const handleAvatar = () => {
    setIsImage(true)
  };
  

  return (
    <>
      <div className='flex flex-column justify-center items-center w-full'>
        <p
          className='text-center font-light border-b-[1px]  border-solid border-[#030303]  w-full border-opacity-30'
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            paddingTop: px(2),
            paddingBottom: px(13),
          }}
        >
          Аватар
        </p>
        <div className='relative '>
          {src && !isImage && (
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
            marginTop: isImage&& px(10),
            marginBottom:  isImage&& px(10),
       
          }}
          >
            <AvatarEditor
              ref={cropRef}
              image={src}
              style={{
                width: px(!isImage ? 320 : 204),
                height: px(!isImage ? 224 : 204),
                borderRadius: isImage&& px(204),
                border: px(204)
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
        <div
          className='flex flex-row justify-center items-center'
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
                {/*    <input type='file' accept='image/*' ref={inputRef} onChange={handleImgChange} /> */}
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
        <div
          style={{
            padding: ` ${px(10)} ${px(15)} ${px(0)} ${px(15)}`,
          }}
        >
          <button
            className='w-full text-white bg-[#0A84FE]'
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              height: px(60),
            }}
            onClick={handleAvatar}
          >
            Ok
          </button>
        </div>
      </div>

            <button
        size='small'
        sx={{ marginRight: '10px', color: 'white', borderColor: 'white' }}
        variant='outlined'
        onClick={(e) => setModalOpen(false)}
      >
        cancel
      </button>
      <button sx={{ background: '#5596e6' }} size='small' variant='contained' onClick={handleSave}>
        Save
      </button>
    </>
  );
};

export default StyledAvatar;
