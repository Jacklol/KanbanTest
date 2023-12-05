import React, { useState } from 'react';
import axios from 'axios';

const FileUpload = () => {
  const [selectedFiles, setSelectedFiles] = useState([]);

  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles((prevSelectedFiles) => [...prevSelectedFiles, ...files]);
  };
  console.log('selectedFiles', selectedFiles);

  const handleFileRemove = (file) => {
    setSelectedFiles((prevSelectedFiles) => prevSelectedFiles.filter((f) => f !== file));
  };

  const handleFileUpload = () => {
    selectedFiles.forEach((file) => {
      const reader = new FileReader();
      reader.readAsText(file);
      reader.onload = () => {
        const fileContent = reader.result;
        const formData = new FormData();
        formData.append('file', file);
        axios.post('/api/upload', formData).then((response) => {
          console.log(response.data); // здесь можно обработать ответ от сервера
        });
      };
    });
    setSelectedFiles([]);
  };

  return (
    <div>
      <input type="file" multiple onChange={handleFileSelect} />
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
