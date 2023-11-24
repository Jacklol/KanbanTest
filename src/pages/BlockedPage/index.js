import { TypesIcon } from '@/types/TypesIcon';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { useEffect } from 'react';
import { Button } from '../../components';

export const BlockedPage = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const px = (size) =>
    size < 0
      ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
      : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

  return (
    <main>
      <div className='global-container'>
        <div className='flex flex-column min-h-screen h-auto' style={{
          padding: `${px(10)} ${px(20)} ${px(72)} ${px(20)}`
        }}>
          <div style={{
            padding: `${px(15)} 0`,
          }}>
            <Link to='/login'>
              <Icon
                viewBox='0 0 11.6 19.8'
                width={px(11.6)}
                height={px(19.8)}
                type={TypesIcon.BACK}
              />
            </Link>
          </div>

          <div className='flex justify-center' style={{
            padding: `${px(10)} 0 ${px(11.7)} 0`,
          }}>
            <Icon
              viewBox='0 0 59.3 59.3'
              width={px(59.3)}
              height={px(59.3)}
              type={TypesIcon.REDCLOSE}
            />
          </div>
          <p style={{
            fontSize: px(32),
            lineHeight: px(32),
            marginBottom: px(10),
          }} className='text-center text-[#000000]'>
            Вход временно
            <br /> заблокирован
          </p>
          <p style={{
            fontSize: px(20),
            lineHeight: px(26),
          }} className='text-center text-[#000000] font-normal'>
            Вы 3 раза подряд неверно ввели код доступа. Попробуйте еще раз <br /> через 5 минут.
          </p>

          <Button style={{
            padding: `${px(17)} ${px(12)} ${px(17)} ${px(13)}`
          }} type='submit' className='border-[1px] border-solid border-[#dddddd]' disabled={false}  borderRadius={0} marginTop={20} >
            ОК
          </Button>
        </div>
      </div>
    </main>
  );
};
