import React from 'react';

export const StyledVideo = ({ src }) => {
  return (
    <>
      {src && (
        <video preload='yes' controls autoplay loop width='100%' height='auto'>
          <source src={`${src}#t=0.1`} type='video/mp4' />
        </video>
      )}
    </>
  );
};

export default StyledVideo;
