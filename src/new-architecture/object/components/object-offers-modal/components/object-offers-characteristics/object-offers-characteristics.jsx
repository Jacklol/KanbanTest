import React, { useState } from 'react';

import { Checkbox } from '../../../../../../components/checkbox';
import { Icon } from '../../../../../../components/Icon';
import { TypesIcon } from '../../../../../../types/TypesIcon';
import { px } from '../../../../../utils';

export const ObjectOffersCharacteristics = ({ characteristicsItems }) => {
  const [showCharacteristics, setShowCharacteristics] = useState();
  return (
    <div className="container">
      {characteristicsItems[0].map((characteristicsItem, index) => (
        <div className="search-menu-filter-block" style={{ paddingBottom: px(40) }} key={index}>
          {characteristicsItem?.title !== 'Рыбалка' && (
            <div className="search-menu-filter-block-top">
              <h4 style={{ color: '#ffffff80' }}>{characteristicsItem.title}</h4>
              <div className="search-menu-filter-block-reset" aria-hidden>
                {showCharacteristics ? 'Скрыть' : 'Показать'}
              </div>
            </div>
          )}
          <div
            className="search-menu-filter-block-bottom"
            style={{
              paddingTop: characteristicsItem?.title === 'Рыбалка' && px(0),
            }}
          >
            {characteristicsItem?.options?.map((option, key) =>
              option.value !== 'sport' && option.value !== 'love' ? (
                <div key={key} className="search-menu-filter-block-item selected">
                  <h5 style={{ color: '#ffffff' }}>{option?.label}</h5>
                  {!option?.withoutCheckbox && (
                    <Checkbox
                      className="search-menu-filter-block-checkbox"
                      checked
                      onChange={() => {}}
                    />
                  )}
                  {option?.withNumber && (
                    <p
                      className="pointer-events-auto absolute z-[2] font-normal text-white"
                      style={{ right: px(79), fontSize: px(20), lineHeight: px(26) }}
                    >
                      1
                    </p>
                  )}
                </div>
              ) : (
                <div key={option.label} className="search-menu-filter-block-game-item checked">
                  <div className="search-menu-filter-block-game-content">
                    <div className="search-menu-filter-block-game-svg text-[#ffffff80]">
                      <Icon
                        type={TypesIcon.GAMESWHITE}
                        width={px(24.128)}
                        height={px(26.848)}
                        viewBox="0 0 24.128 26.848"
                        stoke="#fffff80"
                      />
                    </div>
                    <div>
                      <h3 style={{ color: '#ffffff80' }}>{characteristicsItem.title}</h3>
                      <p style={{ color: '#ffffff' }}>{option.label}</p>
                    </div>
                  </div>
                  <Checkbox checked onChange={() => {}} />
                </div>
              ),
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ObjectOffersCharacteristics;
