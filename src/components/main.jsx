import { Icon } from '@/components/Icon';
import { TypesIcon } from '@/types/TypesIcon';
import { useLocation, useNavigate } from 'react-router-dom';
import { px } from './../constants/Px';
import { useEffect } from 'react';
import Banner from './banner';

export const Main = ({
  registration,
  isIconRegistretion,
  title,
  children,
  navigatePatch,
  light,
  center,
  lineHeight,
  fontSize,
  backSubmit,
  feedback,
  paddingBottom,
  withUserId,
  withBanner,
                       titleWidth
}) => {
  const navigete = useNavigate();
  const { pathname } = useLocation();

  const handleNavigateBack = () => {
    navigete(navigatePatch || -1);
    if (backSubmit) {
      backSubmit();
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className='home-add-popup-container'>
      <div className='home-add-popup-container-overflow'>
        <div className={`  home-add-popup-content ${paddingBottom ? 'pb-[80px]' : ''}`}>
          {withUserId && (
            <div
              style={{ top: px(22) }}
              className='absolute left-0 right-0 flex flex-row justify-center items-center'
            >
              <p className='font-normal' style={{ fontSize: px(20), lineHeight: px(26) }}>
                ID 484949
              </p>
            </div>
          )}
          {withBanner && <Banner />}

          <div
            className=' absolute top-0'
            style={{
              height: px(60),
              width: px(60),
              right: `${(registration || feedback) && px(0)}`,
              left: `${!registration && !feedback && px(0)}`,
            }}
            onClick={handleNavigateBack}
          >
            <div
              style={{
                marginTop: px(19),

                marginLeft: `${!registration && !feedback && px(15)}`,
                marginRight: `${(registration || feedback) && px(28)}`,
                justifyContent: !registration && !feedback ? 'start' : 'end',
              }}
              className=' bg-[#fff] cursor-pointer  flex justify-end '
            >
              {registration || feedback ? (
                <Icon type={TypesIcon.CLOSE} viewBox='0 0 17 17' width={px(17)} height={px(17)} />
              ) : (
                <Icon
                  type={TypesIcon.COLORBACK}
                  viewBox='0 0 11.6 19.76'
                  width={px(11.6)}
                  height={px(19.76)}
                />
              )}
            </div>
          </div>
          <div
            style={{
              padding: `${withBanner ? px(10) : px(19)} ${px(15)} ${px(18)} ${px(15)}`,
            }}
          >
            {title &&
              (!registration ? (
                <p
                  style={{
                    fontSize: `${px(fontSize || 32)}`,
                    lineHeight: ` ${px(lineHeight || 43)}`,
                    width: titleWidth && px(289),
                  }}
                  className={`${light ? 'font-light' : 'font-normal'} text-[#000000] ${
                    center && 'text-center'
                  } whitespace-pre-wrap `}
                >
                  {title}
                </p>
              ) : (
                <div
                  style={{
                    paddingBottom: px(18),
                    gap: px(10),
                  }}
                  className='flex justify-center items-center'
                >
                  {!isIconRegistretion && (
                    <Icon
                      type={TypesIcon.HUMAN}
                      viewBox='0 0 24.98 24.98'
                      width={px(24.98)}
                      height={px(24.98)}
                    />
                  )}
                  <p
                    style={{
                      fontSize: px(fontSize || 32),
                      lineHeight: px(lineHeight || 43),
                    }}
                    className={`${light ? 'font-light' : 'font-normal'} text-[#000000] ${
                      center && 'text-center'
                    } `}
                  >
                    {title}
                  </p>
                </div>
              ))}
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
