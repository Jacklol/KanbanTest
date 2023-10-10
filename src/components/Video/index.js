import React from 'react';

const Video = ({ src }) => {
  return (
    <>
      {src && (
        <video preload='yes' controls autoPlay loop width='100%' height='auto'>
          <source src={`${src}#t=0.1`} type='video/mp4' />
        </video>
      )}
    </>
  );
};

export default Video;
