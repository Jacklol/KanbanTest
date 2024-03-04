import { Icon } from '../../components/Icon';
import { HomeAddPopup } from '../../components/home-add-popup';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { RoundedButton } from '../../components';

export const BookingPage = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div className="global-container">
      <main>
        <HomeAddPopup book>
          <p style={{ paddingBottom: px(12) }}>
            Бронирование доступно только зарегистрированным пользователям
          </p>
          <div className="mb-[20px] flex items-center" style={{ gap: px(10), paddingLeft: px(11) }}>
            <button
              className="flex items-center overflow-hidden rounded-[100px] border-[1px] border-[#0A84FE] bg-white font-normal text-[#0A84FE] "
              style={{ height: px(50), fontSize: px(20) }}
              onClick={() => navigate('/registration')}
            >
              <span
                className="flex items-center bg-[#0A84FE] rounded-l-[50%]"
                style={{ paddingRight: px(12), paddingLeft: px(12),height:px(50) }}
              >
                <Icon
                  type={TypesIcon.REGISTRATION}
                  width={px(21.66)}
                  height={px(21.66)}
                  viewBox={'0 0 21.66 21.66'}
                />
              </span>
              <span style={{ paddingRight: px(21), paddingLeft: px(6) }}>Регистрация</span>
            </button>
            <div>
              <RoundedButton
                style={{
                  position: 'relative',
                  margin: 'auto',
                }}
                bgColor="white"
                bgShadow
              >
                <Icon
                  type={TypesIcon.LAMPBLUE}
                  fill="#0A84FE"
                  width={px(27.5)}
                  height={px(26.233)}
                  viewBox={'0 0 27.5 26.233'}
                />
              </RoundedButton>
            </div>
          </div>
        </HomeAddPopup>
      </main>
    </div>
  );
};
