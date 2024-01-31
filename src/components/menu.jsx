import React from 'react';

import { MenuItem } from './menu-item';

export const Menu = ({ data, activeId }) => (
  <div className="menu">
    <div className="items grid h-[100%] grid-cols-3 grid-rows-4">
      {data.map(menuItem => (
        <MenuItem
          key={menuItem.id}
          activeId={activeId}
          iconType={menuItem.icon}
          iconWidth={menuItem.width}
          iconHeight={menuItem.height}
          iconViewBox={menuItem.viewBox}
          title={menuItem.title}
          link={menuItem.link}
        />
      ))}
    </div>
  </div>
);

export default Menu;
