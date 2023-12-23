import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';

export const ImageBlock = ({ className, video, src, adLink, ...props }) => {
  return (
    <>
      <div {...props} className={`image-block ${className || ''}`}>
        {!video && <img className='image-block__image' alt='block' src={src} />}
        {video && (
          <div className='image-block__image__video-add'>
            <Link to={adLink} target="_blank">
              <img className={`image-block__image video `} alt='block' src={src} />
            </Link>
            {video && (
              <Link to={adLink} className={`image-block__play-button video `} target="_blank">
                <Icon viewBox='0 0 50 50' width={px(50)} height={px(50)} type={TypesIcon.VIDEO} />
              </Link>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default ImageBlock;
