// src/components/Icon.jsx
import React from 'react';

import TypesIcon from '@/types/TypesIcon';


const modules = import.meta.glob('../assets/icons/*.svg', { import: 'default', eager: true });

const fileNameFromType = type =>
  type
    .toLowerCase() 
    .replace(/_/g, '-'); 

const sprite = Object.values(TypesIcon).reduce((acc, typeValue) => {
  const fileName = fileNameFromType(typeValue);
  const path = `../assets/icons/${fileName}.svg`;
  const Svg = modules[path];

  if (!Svg) {
    console.warn(`Icon: не найден файл ${path} для типа "${typeValue}"`);
  } else {
    acc[typeValue] = Svg;
  }

  return acc;
}, {});

export const Icon = React.memo(
  ({ type, width = 24, height = 24, fill = 'currentColor', ...props }) => {
    const Svg = sprite[type];
    if (!Svg) return null;
    return <Svg width={width} height={height} fill={fill} {...props} />;
  }
);
