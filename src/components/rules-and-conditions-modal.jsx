import React, { useEffect } from 'react';

import { BackButton } from '../new-architecture/shared';
import { px } from '../new-architecture/utils';
import TypesIcon from '../types/TypesIcon';
import { Icon } from './Icon';

export const RulesAndConditionsModal = ({ onClose, isOpen }) => {
  useEffect(() => {
    if (isOpen) {
      document.documentElement.classList.add('lock');
    } else {
      document.documentElement.classList.remove('lock');
    }

    return () => document.documentElement.classList.remove('lock');
  }, [isOpen]);
  return (
    <div className="fixed top-0 z-[102] h-full w-full max-w-[768px] bg-white">
      <div className="scrollable-container h-full">
        <div className="global-container">
          <div className="scrollable-container max-h-full">
            <BackButton onClick={onClose} marker />
          </div>
          <main>
            <div
              className="bg-white"
              style={{
                padding: `${px(20)} ${px(12)} ${px(0)} ${px(15)}`,
              }}
            >
              <h1
                className="text-center font-light"
                style={{
                  fontSize: px(32),
                  lineHeight: px(32),
                }}
              >
                Правила и условия
              </h1>
              <h2
                className="text-start font-normal"
                style={{
                  paddingBottom: px(40),
                  paddingTop: px(32),
                  fontSize: px(15),
                  lineHeight: px(20),
                }}
              >
                Последнее обновление 16/16/2021
              </h2>
              <h2
                className="text-start font-normal"
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  paddingBottom: px(10),
                  width: px(156),
                }}
              >
                Положение о правилах и .....:
              </h2>
              <p
                className="font-normal"
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                }}
              >
                Мы уделяем большое внимание конфиденциальности ваших даннных. Конечно, это расхожая
                фраза в подобных документах, но мы действительно серьезно относимся к безопасности.
                Пользуясь услугами Бронируй и Играй, вы оказываете нам доверие, и мы это ценим. Мы
                прилагаем все усилия, чтобы сохранить ваши личные данные в безопасности.
              </p>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
export default RulesAndConditionsModal;
