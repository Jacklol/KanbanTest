import React, { useRef, useState } from 'react';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import CustomAlert from './custom-alert';

export const FileUpload = ({ selectedFiles, setSelectedFiles }) => {
  const inputRef = useRef(null);


  const [showAlert, setShowAlert] = useState(false);

  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles((prevSelectedFiles) => [...prevSelectedFiles, ...files]);
  };

  const handleFileRemove = (file) => {
    setSelectedFiles((prevSelectedFiles) => prevSelectedFiles.filter((f) => f !== file));
    setShowAlert(false);
  };

  const handleCloseAlert = () => {
    setShowAlert(false);
  };

  const handleShowAlert = () => {
    setShowAlert(true);
  };

  return (
    <div>
      <div
        style={{
          height: px(60),
          paddingLeft: px(18),
        }}
        className='flex   border-solid border-[1px] border-black border-opacity-30'
      >
        <label>
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className='opacity-50 font-normal'
          >
            Карточка клиента
          </p>
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className='text-[#0A84FE] font-normal'
          >
            Прикрепить файл
          </p>
          <input
            className='overflow-hidden w-0 h-0 leading-0 m-0 p-0 opacity-0 '
            ref={inputRef}
            id='upload-photo'
            type='file'
            accept='image/*'
            multiple
            onChange={handleFileSelect}
          />
        </label>
      </div>
      <div
        style={{
          gap: px(27),
          marginTop: px(13),
          marginBottom: px(20),
        }}
        className='flex flex-col'
      >
        {selectedFiles.map((file) => (
          <div
            key={file.name}
            className='flex items-center'
            style={{
              gap: px(12),
            }}
          >
            <div
              style={{
                gap: px(10),
                width: px(159),
              }}
              className='flex justify-between'
            >
              <Icon
                type={TypesIcon.DOCUMENTFINANCE}
                width={px(18.018)}
                height={px(23.655)}
                viewBox={'0 0 18.018 23.655'}
              />

              <p
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  width: px(131),
                }}
                className='text-[#0A84FE] font-normal'
              >
                {file.name.substring(0, 13)}
              </p>
            </div>
            <div className='flex flex-1 justify-between  items-center'>
              <p>{`${
                (file.size / (1024 * 1024)).toFixed(1) >= 0.1
                  ? (file.size / (1024 * 1024)).toFixed(1)
                  : 0.1
              }Мб`}</p>
              <Icon
                onClick={handleShowAlert}
                type={TypesIcon.CLOSERED}
                width={px(40)}
                height={px(40)}
                viewBox={'0 0 40 40'}
              />
              {showAlert && (
                <CustomAlert
                  onClickButtonSubmit={() => handleFileRemove(file)}
                  onClickButtonClose={handleCloseAlert}
                  title={'Удалить файл?'}
                  buttonLeftText={'Нет'}
                  buttonRightText={'Да'}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FileUpload;
