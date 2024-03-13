import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router';

import { Main } from '../../components';
import { Icon } from '../../components/Icon';
import { PrivacyPolicyModal } from '../../components/privacy-policy-modal';
import { mobilePageLinks as mobile } from '../../constants/Component';
import { px } from '../../constants/Px';
import { authActiveIdSelector, authActiveType } from '../../selectors/auth';


export const MobilePage = () => {
  const navigate = useNavigate();
  const { pathname, search, state } = useLocation();
  const activeId = useSelector(authActiveIdSelector);
  const [privacyPolicyOpen, setPrivacyPolicyOpen] = useState(false);
  const navigeRoute = link => {
    navigate(`/${link}`);
  };

  const activeType = useSelector(authActiveType);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (search === '?openPrivacy=true') {
      setPrivacyPolicyOpen(true);
    }
  }, [pathname, search]);

  return (
    <>
      <Main
        title="Мобильная версия"
        light
        navigatePatch={`${
          activeId && activeId !== 100_000_000 && activeType !== 'administeredProfile'
            ? activeType === 'object' || activeType === 'administeredObject'
              ? '/user-object'
              : '/user-competition'
            : '/profile'
        }`}
      >
        <div
          style={{
            paddingTop: `${px(22)}`,
          }}
        >
          {mobile?.map(item => (
            <div
              className="flex flex-row items-center   "
              style={{
                paddingBottom: item.paddingBottom,
              }}
              key={item.id}
              onClick={() =>
                item?.link === './privacy' ? setPrivacyPolicyOpen(true) : navigeRoute(item?.link)
              }
              onKeyDown={() => navigeRoute(item?.link)}
            >
              {item?.iconName && (
                <div
                  style={{
                    width: `${px(58)}`,
                  }}
                >
                  <Icon
                    width={px(item.width)}
                    height={px(item.height)}
                    viewBox={item.viewBox}
                    type={item.iconName}
                  />
                </div>
              )}
              <p
                className="w-full font-normal"
                style={{
                  fontSize: `${px(20)}`,
                  lineHeight: `${px(26)}`,
                }}
              >
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </Main>
      {privacyPolicyOpen && (
        <PrivacyPolicyModal
          isOpen={privacyPolicyOpen}
          onClose={() => {
            if(!state?.prevPath){
              navigate(-1)
            } else
            setPrivacyPolicyOpen(false);
          }}
        />
      )}
    </>
  );
};
