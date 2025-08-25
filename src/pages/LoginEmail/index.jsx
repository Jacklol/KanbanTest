import { useNavigate } from 'react-router-dom';

import { Icon } from '@/new-architecture/shared';
import { TypesIcon } from '@/types/TypesIcon';

import { px } from '../../constants/Px';

const Main = ({ title, children, navigatePatch }) => {
  const navigate = useNavigate();

  const handleNavigateBack = () => {
    navigate(navigatePatch || -1);
  };

  return (
    <div className="global-container">
      <main>
        <div className="min-h-screen h-auto">
          <div className="search-menu-item-filter-close" onClick={handleNavigateBack}>
            <Icon
              type={TypesIcon.COLOR_BACK}
              viewBox="0 0 11.6 19.76"
              width={px(11.6)}
              height={px(17)}
            />
          </div>

          <div
            style={{
              padding: `${px(20)} ${px(16)} ${px(18)} ${px(15)}`,
            }}
          >
            <p
              style={{
                fontSize: px(32),
                lineHeight: px(32),
              }}
              className=" text-[#000000]  font-light"
            >
              {title}
            </p>

            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Main;
