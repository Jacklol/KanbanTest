/* eslint-disable no-unsafe-optional-chaining */
import React, { useState } from 'react';

import { Checkbox } from '../../../components/checkbox';
import { Icon } from '../../../components/Icon';
import { TypesIcon } from '../../../types/TypesIcon';
import { px } from '../../utils';
import { FieldView } from '../field-view';

export const FieldGroupView = ({ items, radio, title }) => {
  const [show, setShow] = useState(false);

  return radio ? (
    <div className="search-menu-filter-block-game">
      {items?.map?.(option => (
        <div aria-hidden key={option.label} className="search-menu-filter-block-game-item selected">
          <div className="search-menu-filter-block-game-content">
            <div
              className="search-menu-filter-block-game-svg"
              style={{
                color: '#ffffff80',
              }}
            >
              <Icon
                type={TypesIcon.GAMES}
                width={px(24.128)}
                height={px(26.848)}
                viewBox="0 0 24.128 26.848"
              />
            </div>
            <div>
              <h3 style={{ color: '#ffffff80' }}>{title}</h3>
              <p style={{ color: '#ffffff' }}>{option?.label}</p>
            </div>
          </div>
          <Checkbox checked />
        </div>
      ))}
    </div>
  ) : (
    <div className="search-menu-filter-block">
      <div className="search-menu-filter-block-top">
        <h4 className="view">{title}</h4>
        {show ? (
          <div aria-hidden className="search-menu-filter-block-show" onClick={() => setShow(!show)}>
            Скрыть
          </div>
        ) : (
          <div aria-hidden className="search-menu-filter-block-show" onClick={() => setShow(!show)}>
            Показать
          </div>
        )}
      </div>
      {show && (
        <div className="search-menu-filter-block-bottom">
          {items.map(option => (
            <FieldView {...option} checked key={option.label} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FieldGroupView;
