import { Icon } from '@/components/Icon';
import { TypesIcon } from '@/types/TypesIcon';
import { useNavigate } from 'react-router-dom';
import { px } from './../constants/Px';
import { colors } from '../constants/Colors';

export const Registration = ({ title, children, navigatePatch }) => {
  const navigete = useNavigate();

  const handleNavigateBack = () => {
    navigete(navigatePatch || -1);
  };
  

  return (
    <div className='global-container'>
      <main>
        <div
          style={{
            padding: `${px(19)} ${px(15)} ${px(72)} ${px(15)}`,
            maxWidth: px(768),
            minHeight: '100vh',
          }}
          className='w-full h-auto '
        >
          <div>
            <div className='flex justify-end'>
              <Icon
                type={TypesIcon.CLOSE}
                viewBox='0 0 17 17'
                width={px(17)}
                height={px(17)}
                onClick={handleNavigateBack}
              />
            </div>
            {title && (
              <div
                style={{
                  margin: `${px(43)} ${px(0)} ${px(18)} ${px(0)}`,
                }}
                className='flex justify-center items-center'
              >
                <Icon
                  type={TypesIcon.HUMAN}
                  viewBox='0 0 40 40'
                  width={px(44.98)}
                  height={px(44.98)}
                  fill={colors.black}
                />
                <p
                  style={{
                    fontSize: px(32),
                  }}
                  className='text-center text-[#000000]  font-light'
                >
                  {title}
                </p>
              </div>
            )}
          </div>
          {children}
        </div>
      </main>
    </div>
  );
};
