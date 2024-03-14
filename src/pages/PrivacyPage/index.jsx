import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';

export const PrivacyPage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const handleClose = () => {
    navigate(-1);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="global-container">
      <main>
        <div
          className="relative bg-[#fff]"
          style={{
            padding: ` ${px(20)} ${px(15)}`,
          }}
          onClick={handleClose}
        >
          <div className="absolute " style={{ top: px(0.9), right: px(17) }}>
            <Icon
              type={TypesIcon.MARKER}
              viewBox="0 0 25 37.357"
              width={px(25)}
              height={px(37.357)}
            />
          </div>
          <div className="cursor-pointer">
            <Icon
              type={TypesIcon.COLORBACK}
              viewBox="0 0 11.61 19.762"
              width={px(11.61)}
              height={px(19.762)}
            />
          </div>
        </div>

        <div
          className="bg-white"
          style={{
            padding: `${px(20)} ${px(12)} ${px(0)} ${px(15)}`,
          }}
        >
          <h1
            className="text-start font-light"
            style={{
              fontSize: px(32),
              lineHeight: px(32),
            }}
          >
            Политика конфиденциальн...
          </h1>
          <h2
            className="text-start font-normal"
            style={{
              paddingBottom: px(40),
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
            }}
          >
            Положение о конфиденциальности:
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
  );
};
