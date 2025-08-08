import { useState } from 'react';
import { Link } from 'react-router-dom';

import { Main } from '../../components';
import { Switch } from '../../components/switch';
import { px } from '../../constants/Px';

const NotificationPushCodes = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <Main title="Push-коды ">
      <div className="flex-column flex ">
        <p
          className="font-normal"
          style={{
            fontSize: px(15),
            lineHeight: px(20),
            paddingBottom: px(65),
          }}
        >
          Уведомления о бронировании, платежах и других операций
        </p>
        <div>
          <div className="flex-column flex ">
            <div
              className="flex flex-row items-center justify-between"
              style={{
                paddingBottom: px(36),
              }}
            >
              <h1
                className="font-normal"
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  paddingRight: px(111),
                }}
              >
                Устройства
              </h1>
              <Link to={'#'}>
                <p
                  className="font-normal text-[#0A84FE]"
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                  }}
                >
                  Изменить
                </p>
              </Link>
            </div>
            <div className="flex flex-row  items-center justify-between">
              <div className="flex-column flex">
                <p
                  className="font-normal"
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),
                  }}
                >
                  Iphone
                </p>
                <p
                  className="font-normal"
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                  }}
                >
                  Текущее
                </p>
              </div>
              <div
                style={{
                  width: px(51),
                  height: px(31),
                }}
              >
                <Switch toggle={toggle} setToggle={setToggle} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Main>
  );
};


export default NotificationPushCodes;
