import React, { useRef, useState } from 'react';
import axios from 'axios';
import { px } from '../constants/Px';

const FileUpload = () => {
  const inputRef = useRef(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [error, setError] = useState('');
  const maxFileSize = 250 * 1024 * 1024;
  console.log('selectedFiles', selectedFiles);
  const acceptFileType =
    'image/*,.png,.jpeg,.ico,.gif,.webp,telegram.svg,.psd,.cdr,.raw,.mp4,.mov,.avi,.wmv,.webm,.mkv,.mpeg-2,.pdf,.edoc';

  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles((prevSelectedFiles) => [...prevSelectedFiles, ...files]);
  };
  console.log('selectedFiles', selectedFiles);

  const handleFileRemove = (file) => {
    setSelectedFiles((prevSelectedFiles) => prevSelectedFiles.filter((f) => f !== file));
  };

  const handleFileUpload = (event) => {
    if (event.target.files) {
      const { files } = event.target;

      for (let i = 0; i < files.length; i++) {
        const file = files.item(i);

        if (file) {
          console.log('file.size');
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
            setSelectedFiles((prevState) => ({
              ...prevState,
              [file.name]: String(ev.target?.result) || '',
            }));

            const formDateFile = new FormData();
            formDateFile.append('files', file);
            formDateFile.append('files', file);
            // dispatch(profileAvatar(formDateFile));
          };

          reader.readAsDataURL(file);
        }
      }
    }
  };

  return (
    <div>
      <label className='border-solid  border-black border-opacity-30'>
        <input
          className='overflow-hidden w-0 h-0 leading-0 m-0 p-0 opacity-0'
          ref={inputRef}
          id='upload-photo'
          type='file'
          accept='image/*'
          multiple
          onChange={handleFileSelect}
        />
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
          className='opacity-50'
        >
          Карточка клиента
        </p>
        <p style={{
            fontSize: px(20),
            lineHeight: px(26),
          }} className='text-[#389BFE]'> Прикрепить файл</p>
      </label>
      {/* <input type="file" multiple onChange={handleFileSelect} /> */}
      {selectedFiles.map((file) => (
        <div key={file.name}>
          {file.name}
          <button onClick={() => handleFileRemove(file)}>Удалить</button>
        </div>
      ))}
      <button onClick={handleFileUpload}>Загрузить</button>
    </div>
  );
};

export default FileUpload;
