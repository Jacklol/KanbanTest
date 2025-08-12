import { lazy, Suspense } from 'react';

import { colors } from '../../../constants/Colors';
import { TypesIcon } from '../../../types/TypesIcon';

const iconImporters = {};
const modules = import.meta.glob('./icons/**/*.svg');
// --- Debug: сравнение списка SVG и ключей TypesIcon ---
try {
  const svgKeys = Object.keys(modules).map(path =>
    path
      .substring(path.lastIndexOf('/') + 1)
      .replace('.svg', '')
      .toUpperCase()
      .replace(/-/g, '_')
  );
  const typesKeys = Object.keys(TypesIcon);

  const missingInTypesIcon = svgKeys.filter(k => !typesKeys.includes(k));
  const missingInIconsFolder = typesKeys.filter(k => !svgKeys.includes(k));

  // Combine differences into a single array and log it
  const differences = [
    ...missingInTypesIcon.map(name => ({ name, status: 'missing_in_TypesIcon' })),
    ...missingInIconsFolder.map(name => ({ name, status: 'missing_in_icons_folder' })),
  ];
  if (differences.length) {
    // eslint-disable-next-line no-console
    console.log('[Icon] Differences array:', differences);
  }

  if (missingInTypesIcon.length || missingInIconsFolder.length) {
    // Используем groupCollapsed, чтобы не засорять консоль
    // Печатаем один раз на инициализации модуля
    // eslint-disable-next-line no-console
    console.groupCollapsed('[Icon] Несоответствия icons ↔ TypesIcon');
    if (missingInTypesIcon.length) {
      // eslint-disable-next-line no-console
      console.warn('Есть SVG без соответствующих ключей в TypesIcon:', missingInTypesIcon);
    }
    if (missingInIconsFolder.length) {
      // eslint-disable-next-line no-console
      console.warn('Есть ключи TypesIcon без соответствующих SVG:', missingInIconsFolder);
    }
    // eslint-disable-next-line no-console
    console.groupEnd();
  }
} catch (e) {
  // eslint-disable-next-line no-console
  console.warn('[Icon] Не удалось проверить соответствие icons и TypesIcon:', e);
}
// --- /Debug ---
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
