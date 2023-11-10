import { Icon } from '@/components/Icon';
import { TypesIcon } from '@/types/TypesIcon';
import { useNavigate } from 'react-router-dom';
import { px } from './../constants/Px';

export const Main = ({ title, children, navigatePatch, light }) => {
  const navigete = useNavigate();

  const handleNavigateBack = () => {
    navigete(navigatePatch || -1);
  };

  return (

      <div className='home-add-popup-container'>
        <div className='home-add-popup-container-overflow'>
          <div className='home-add-popup-content'>
            <div
              style={{
                top: px(20),
                left: px(15),
              }}
              className='absolute'
            >
              <Icon
                type={TypesIcon.COLORBACK}
                viewBox='0 0 11.6 19.76'
                width={px(11.6)}
                height={px(19.76)}
                onClick={handleNavigateBack}
              />
            </div>
            <div
              style={{
                padding: `${px(0)}  ${px(15)}`,
              }}
            >
              {title && (
                <p
                  style={{
                    fontSize: `${px(32)}`,
                    lineHeight: ` ${px(43)}`,
                    paddingTop: `${px(19)}`,
                  }}
                  className={`${
                        light? 'font-light': 'font-normal'
                      } text-[#000000] text-center`}
                >
                  {title}
                </p>
              )}
              {children}
            </div>
          </div>
        </div>
      </div>

  );
};
