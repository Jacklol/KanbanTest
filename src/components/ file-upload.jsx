import React, { useRef, useState } from 'react';

import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { CustomAlert } from './custom-alert';
import { Icon } from './Icon';

export const FileUpload = ({ selectedFiles, setSelectedFiles }) => {
  const inputRef = useRef(null);

  const [showAlert, setShowAlert] = useState(false);
  const [showMaxLinitAlert, setShowMaxLinitAlert] = useState(false);

  const handleFileSelect = event => {
    const files = [...event.target.files];

    const fileCount = (files?.length || 0) + (selectedFiles?.length || 0);
    if (fileCount > 3) {
      setShowMaxLinitAlert(true);
    } else {
      setSelectedFiles(prevSelectedFiles => [...prevSelectedFiles, ...files]);
    }
    // eslint-disable-next-line no-param-reassign
    event.target.value = '';
  };

  const handleFileRemove = file => {
    setSelectedFiles(prevSelectedFiles => prevSelectedFiles.filter(f => f !== file));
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
        className="flex   border-[1px] border-solid border-black border-opacity-30"
      >
        <label htmlFor="upload-photo">
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className="font-normal opacity-50"
          >
            Карточка клиента
          </p>
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className="font-normal text-[#0A84FE]"
          >
            Прикрепить файл
          </p>
          <input
            className="leading-0 m-0 h-0 w-0 overflow-hidden p-0 opacity-0 "
            ref={inputRef}
            id="upload-photo"
            type="file"
            accept="image/*"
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
        className="flex flex-col"
      >
        {selectedFiles.map(file => (
          <div
            key={file.name}
            className="flex items-center"
            style={{
              gap: px(12),
            }}
          >
            <div
              style={{
                gap: px(10),
                width: px(159),
              }}
              className="flex justify-between"
            >
              <Icon
                type={TypesIcon.DOCUMENTFINANCE}
                width={px(18.018)}
                height={px(23.655)}
                viewBox="0 0 18.018 23.655"
              />

              <p
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  width: px(131),
                }}
                className="font-normal text-[#0A84FE]"
              >
                {file.name.slice(0, 13)}
              </p>
            </div>
            <div className="flex flex-1 items-center  justify-between">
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
                viewBox="0 0 40 40"
              />
              {showAlert && (
                <CustomAlert
                  onClickButtonSubmit={() => handleFileRemove(file)}
                  onClickButtonClose={handleCloseAlert}
                  title="Удалить файл?"
                  buttonLeftText="Нет"
                  buttonRightText="Да"
                />
              )}
            </div>
          </div>
        ))}
      </div>
      {showMaxLinitAlert && (
        <CustomAlert
          onClickButtonSubmit={() => setShowMaxLinitAlert(false)}
          title="Максимальное колличество  фaйлов  3"
          single
          buttonRightText="Ок"
        />
      )}
    </div>
  );
};

export default FileUpload;
