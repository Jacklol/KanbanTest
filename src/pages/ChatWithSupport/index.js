import React, { useEffect, useState } from 'react';

import { Checkbox, Main } from '../../components';
import { Icon } from '../../components/Icon';
import { appealsPage } from '../../constants/Component';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';

export const ChatWithSupport = () => {
  const [selectedMessager, setSelectedMessager] = useState();

  const handleMessagerSelect = messager => {
    setSelectedMessager(messager);
  };

  const handleLinkClick = () => {
    if (selectedMessager) {
      // TODO: Замените ссылки для перехода
      let messagerUrl = '';
      switch (selectedMessager) {
        case 'whatsapp': {
          messagerUrl = 'https://web.whatsapp.com/';
          break;
        }
        case 'telegram': {
          messagerUrl = 'https://web.telegram.org/';
          break;
        }
        case 'viber': {
          messagerUrl = 'viber://chat?number=+1234567890';
          break;
        }
        default: {
          messagerUrl = '';
        }
      }
      if (messagerUrl) {
        window.open(messagerUrl, '_blank');
      }
    }
  };
  return (
    <Main title="Служба техподдержки" light>
      <span className="block" style={{ fontSize: px(15), marginTop: px(24) }}>
        Надежная и эффективная помощь в разрешении технических проблем
      </span>
      <div className="flex flex-col gap-[10px]" style={{ paddingTop: px(15) }}>
        <div style={{ marginBottom: px(10) }} className="flex gap-[16.4px]">
          <div>
            <Icon
              width={px(31.6)}
              height={px(22.2)}
              viewBox="0 0 31.6 22.2"
              type={TypesIcon.ENVELOP}
            />
          </div>
          <p className="font-normal">Ваша соц. сеть</p>
        </div>
        <div className="flex justify-center gap-[30px]">
          <div className="flex flex-col items-center gap-[13px]">
            <div>
              <Icon width={px(50)} height={px(50)} viewBox="0 0 50 50" type={TypesIcon.WHATSUP} />
            </div>
            <div className="pl-[9px]">
              <Checkbox
                checked={selectedMessager === 'whatsapp'}
                onChange={() => handleMessagerSelect('whatsapp')}
              />
            </div>
          </div>

          <div className="flex flex-col items-center gap-[12px]">
            <div>
              <Icon width={px(51)} height={px(51)} viewBox="0 0 51 51" type={TypesIcon.TELEGRAM} />
            </div>
            <div className="pl-[9px]">
              <Checkbox
                checked={selectedMessager === 'telegram'}
                onChange={() => handleMessagerSelect('telegram')}
              />
            </div>
          </div>

          <div className="flex flex-col items-center gap-[11px]">
            <div className="mt-[-2px] opacity-50">
              <Icon width={px(50)} height={px(54)} viewBox="0 0 50 54" type={TypesIcon.VIBER} />
            </div>
            <div className="pl-[9px]">
              {/* <Checkbox
                checked={selectedMessager === 'viber'}
                onChange={() => handleMessagerSelect('viber')}
              /> */}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLinkClick}
          style={{
            display: 'block',
            fontSize: px(24),
            lineHeight: px(32),
            height: px(60),
            paddingTop: px(13),
            marginTop: px(10),
            textAlign: 'center',
            borderRadius: 0,
            color: '#fff',
            fontWeight: '400',
            padding: 0,
            background: '#0a84fe',
          }}
          disabled={!selectedMessager}
          className={`w-fullC ${!selectedMessager && 'opacity-50'} `}
        >
          Перейти
        </button>
      </div>
    </Main>
  );
};
