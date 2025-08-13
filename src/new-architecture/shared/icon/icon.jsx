import { lazy, Suspense } from 'react';

import { colors } from '../../../constants/Colors';
import { TypesIcon } from '../../../types/TypesIcon';

const iconImporters = {};
const modules = import.meta.glob('./icons/**/*.svg');

Object.keys(modules).forEach(path => {
  const fileName = path.substring(path.lastIndexOf('/') + 1).replace('.svg', '');
  const typeKey = fileName.toUpperCase().replace(/-/g, '_');
  if (TypesIcon[typeKey]) {
    iconImporters[TypesIcon[typeKey]] = () => import(`./icons/${fileName}.svg?react`);
  }
});

const sprite = Object.fromEntries(
  Object.entries(iconImporters).map(([key, importer]) => [key, lazy(importer)])
);

export const Icon = props => {
  const {
    type,
    xmlns = 'http://www.w3.org/2000/svg',
    xmlnsXlink = 'http://www.w3.org/1999/xlink',
    viewBox = '0 0 24 24',
    width = '24px',
    height = '24px',
    fill = colors.black,
    color = '',
    currentColor,
    onClick,
    onMouseDown,
    onMouseOver,
    opacity,
    strokeOpacity,
    fillOpacity,
    className,
  } = props;

  const IconComponent = sprite[type];
  if (!IconComponent) {
    console.warn(`Icon type "${type}" not found in sprite`);
    return null;
  }

  return (
    <Suspense fallback={null}>
      <IconComponent
        {...props}
        xmlns={xmlns}
        xmlnsXlink={xmlnsXlink}
        viewBox={viewBox}
        width={width}
        height={height}
        fill={fill}
        stroke={color}
        color={currentColor}
        className={className}
        onClick={onClick}
        onMouseDown={onMouseDown}
        onMouseOver={onMouseOver}
        opacity={opacity}
        strokeOpacity={strokeOpacity}
        fillOpacity={fillOpacity}
      />
    </Suspense>
  );
};

export default Icon;
