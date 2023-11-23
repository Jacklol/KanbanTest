import { Main } from '../../components';
import { px } from '../../constants/Px';
import Switch from '../../components/switch';

export const NotificationDevices = () => {

  return (

      <Main title='Уведомления' light>
        <div
          className='flex flex-column '
          style={{
            paddingTop: px(25),
          }}
        >
          <div
            className='flex flex-row justify-between  items-center'
            style={{
              paddingBottom: px(24),
            }}
          >
            <div>
              <p
                className='font-normal'
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
              >
                Push-уведомления
              </p>
              <p
                className='font-normal'
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                }}
              >
                Уведомления от нас
              </p>
            </div>

            <div
              style={{
                width: px(51),
                height: px(31),
              }}
            >
              <Switch />
            </div>
          </div>

          <div
            style={{
              paddingBottom: px(24),
            }}
          >
            <p
              className='font-normal'
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              Куда присылать push
            </p>
            <p
              className='font-normal'
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
            >
              iphone
            </p>
          </div>

          <div
            style={{
              paddingBottom: px(14),
            }}
          >
            <p
              className='font-normal'
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              Время рассылки
            </p>
            <p
              className='font-normal'
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
            >
              Ежедневно с 9:00 до 23:00
            </p>
          </div>

          <div
            className='flex flex-row justify-between  items-center '
            style={{
              paddingBottom: px(14),
            }}
          >
            <div>
              <p
                className='font-normal'
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
              >
                Раздел уведомлений
              </p>
              <p
                className='font-normal'
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                }}
              >
                Просмотр уведомлений до авторизации
              </p>
            </div>

            <div
              style={{
                width: px(51),
                height: px(31),
              }}
            >
              <Switch />
            </div>
          </div>
          <div
            style={{
              paddingBottom: px(14),
            }}
          >
            <p
              className='font-normal'
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              Push-коды
            </p>
            <p
              className='font-normal'
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
            >
              iphone
            </p>
          </div>
        </div>
      </Main>

  );
};
