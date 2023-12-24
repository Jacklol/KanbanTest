import React from 'react';
import { px } from '../constants/Px';

export const ObjectDescriptionTextarea = ({objectStyles,value,setValue,objectKey}) => {
  const handleKeyDown = (event) => {
    if (event.keyCode === 13) {
      event.preventDefault();
    }}
  return (
    <div>
      <div
        className='border-solid border-[1px] border-[rgb(0,0,0,0.3)] w-full'
        style={{
          marginTop: px(objectStyles.top),
          marginBottom: px(objectStyles.bottom),
          height: px(objectStyles.height),
          paddingTop: px(objectStyles.paddingTop),
          paddingLeft: px(objectStyles.paddingLeft),
          paddingRight: px(objectStyles.paddingRight),
          paddingBottom:px(objectStyles.paddingBottom || 0)
        }}
      >
        <p className='font-normal opacity-50' style={{ fontSize: px(20), lineHeight: px(26) }}>
          {objectStyles.title}
        </p>
        <textarea
          value={value}
          onChange={(e)=>setValue(objectKey,e.target.value)}
          onKeyDown={objectStyles.objectName && handleKeyDown}
          placeholder={objectStyles.placeholder}
          className={`focus:outline-none outline-none w-full ${objectStyles.textareaLight?'font-light':'font-normal'}  placeholder:text-[rgb(0,0,0,0.5)] resize-none`}
          style={{ height: px(objectStyles.textareaHeight), fontSize: px(20), lineHeight: px(26) }}
        />
      </div>
    </div>
  );
};

export default ObjectDescriptionTextarea;