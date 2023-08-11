import React from 'react';

export const Slider = ({ images, className }) => {
  return (
    <div className={`slider ${className || ''}`}>
      {images.map((src, i) => (
        <img
          src={src}
          key={i}
          className="slider__image"
          alt={`slider-${i}`}
        ></img>
      ))}
    </div>
  );
};
