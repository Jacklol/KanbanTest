import { useLocation, useNavigate } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';
import { useEffect } from 'react';

export const RulesAndConditionsPage = () => {
  const navigate = useNavigate();
  const handleClose = () => {
    navigate(-1);
  };
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="global-container">
      <main>
        <div className='bg-[#fff] relative' style={{
          padding:  ` ${px(20)} ${px(15)}`
        }} onClick={handleClose}>
          <div className='absolute ' style={{top:px(0.9),right:px(17)}} >
            <Icon type={TypesIcon.MARKER} viewBox="0 0 25 37.357" width={px(25)} height={px(37.357)} />
          </div>
          <Icon
            type={TypesIcon.COLORBACK}
            viewBox="0 0 11.61 19.762"
            width={px(11.61)}
            height={px(19.762)}
          />
        </div>
        <div className='bg-white h-screen' style={{
          padding: `${px(20)} ${px(12)} ${px(0)} ${px(15)}`,
        }}>
          <h1 className='text-center font-light' style={{
            fontSize: px(32),
            lineHeight: px(32),
          }}>Правила и условия</h1>
          <h2 className='text-start font-normal' style={{
            paddingBottom:  px(40),
            paddingTop:px(32),
            fontSize: px(15),
            lineHeight: px(20),
          }}>Последнее обновление 16/16/2021</h2>
          <h2 className='text-start font-normal' style={{
            fontSize: px(20),
            lineHeight: px(26),
            paddingBottom:  px(10),
            width:px(156),
          }}>Положение о правилах и .....:</h2>
          <p className='font-normal' style={{
            fontSize: px(15),
            lineHeight: px(20)
          }}>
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
