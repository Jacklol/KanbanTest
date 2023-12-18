import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';

export const ImageBlock = ({ className, video,noVideo, src, videoId, adLink, ...props }) => {
  const [videoActive, setVideoActive] = useState(false);

  return (
    <>
      <div {...props} className={`image-block ${className || ''}`}>
        {!video && <img className='image-block__image' alt='block' src={src} />}
        {noVideo && (
          <div className=' image-block__play-button video'>
            <Icon viewBox='0 0 50 50' width={px(50)} height={px(50)} type={TypesIcon.VIDEO} />
          </div>
        )}
        {video && (
          <div className='image-block__image__video-add' onClick={() => setVideoActive(true)}>
            {!videoActive && (
              <Link to={adLink}>
                <img
                  className={`image-block__image video ${videoActive ? 'videoActive' : ''}`}
                  alt='block'
                  src={src}
                />
              </Link>
            )}
            {!videoActive && video && (
              <Link
                to={adLink}
                className={`image-block__play-button video ${videoActive ? 'videoActive' : ''}`}
   
              >
                <Icon
                  viewBox='0 0 50 50'
                  width={px(50)}
                  height={px(50)}
                  type={TypesIcon.VIDEO}
                  className={`${videoActive ? 'videoActive' : ''}`}
                /* onClick={() => setVideoActive(true)}  */
                />
              </Link>
            )}
            {videoActive && (
              <video controls muted loop>
                <source src='/video-example.mp4' type='video/mp4' />
                Ваш браузер не поддерживает видео данного формата.
              </video>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default ImageBlock;
