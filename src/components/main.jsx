import { Icon } from '@/components/Icon';
import { TypesIcon } from '@/types/TypesIcon';
import { useNavigate } from 'react-router-dom';
import { px } from './../constants/Px';

export const Main = ({ title, children, navigatePatch }) => {
  const navigete = useNavigate();

  const handleNavigateBack = () => {
    navigete(navigatePatch || -1);
  };

  return (
    <div className='global-container'>
      <main>
        <div className='min-h-screen h-auto'>
          <div className='search-menu-item-filter-close' onClick={handleNavigateBack}>
            <Icon
              type={TypesIcon.COLORBACK}
              viewBox='0 0 11.6 19.76'
              width={px(11.6)}
              height={px(17)}
            />
          </div>
          <div
            style={{
              padding: `${px(20)} ${px(15)} ${px(18)} ${px(15)}`,
            }}
          >
            {title && (
              <p
                style={{
                  fontSize: px(32),
                  lineHeight: px(32),
                }}
                className='line-clamp-2 text-[#000000]  font-light'
              >
                {title}
              </p>
            )}

            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
