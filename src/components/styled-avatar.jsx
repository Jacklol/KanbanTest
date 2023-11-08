import { useRef, useState } from 'react';
import AvatarEditor from 'react-avatar-editor';
import { px } from '../constants/Px';
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';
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

  const [slideValue, setSlideValue] = useState(10);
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

  return (
    <>
    <div style={{
              marginRight: px(-15),
              marginLeft: px(-15),
            }}>
      <AvatarEditor
        ref={cropRef}
        image={src}
        style={{ width: '100%', height: px(224) }}
        border={50}
        borderRadius={200}
        color={[0, 0, 0, 0.72]}
        scale={slideValue / 10}
        rotate={0}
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

      <small>Click to select image</small>
     
    </>
  );
};

export default StyledAvatar;
