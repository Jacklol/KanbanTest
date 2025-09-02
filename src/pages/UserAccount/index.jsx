import { useContext, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router';

import { getProfile } from '../../actions/profile';
import { Header, Menu } from '../../components';
import { StateContext } from '../../components/state-provider';
import {
  menuCompetitionItems,
  menuGuideItems,
  menuObjectItems,
  menuProfileItems,
} from '../../constants/Component/menu';
import { px } from '../../constants/Px';
import { authActiveIdSelector, authActiveType } from '../../selectors/auth';
import { profileSelector } from '../../selectors/profile';

const UserAccount = () => {
  const stateCtx = useContext(StateContext);
  const showSearch = stateCtx?.showSearch ?? false;
  const setShowSearch = stateCtx?.setShowSearch ?? (() => {});
  const location = useLocation();

  const { pathname } = location;
  const dispatch = useDispatch();

  const profile = useSelector(profileSelector);
  const activeObjectId = useSelector(authActiveIdSelector);
  const activeType = useSelector(authActiveType);
  const isActiveId = useMemo(
    () => activeObjectId === 100_000_000 || activeObjectId === undefined,
    [activeObjectId]
  );
  const data = isActiveId
    ? menuProfileItems
    : activeType === 'object' || activeType === 'administeredObject'
      ? menuObjectItems
      : activeType === 'competition' || activeType === 'administeredCompetition'
        ? menuCompetitionItems
        : menuGuideItems;

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="global-container">
      <main
        style={{
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          backgroundImage: `url(/menu.png)`,
        }}
      >
        <div
          style={{
            marginTop: px(60),
            minHeight: px(677),
            height: '100dvh',
          }}
        >
          <Header fixed profile={profile} setShowSearch={setShowSearch} showSearch={showSearch} />
          <Menu activeObjectId={activeObjectId} data={data} />
        </div>
      </main>
    </div>
  );
};

export default UserAccount;
