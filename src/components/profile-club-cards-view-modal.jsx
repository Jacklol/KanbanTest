import React, { useMemo, useState } from 'react';
import { SwiperSlide } from 'swiper/react';

import { addLeadingZeros, formattedExpirationDate, standartDate } from '../constants/Function';
import { px } from '../constants/Px';
import { BackButton } from '../new-architecture/shared';
import { FooterSlider } from './footer-slider';
import { LoyalCard } from './loyal-card';
import { LoyaltyCard } from './loyalty-card';

export const ProfileClubCardsViewModal = ({ data, setShowProfileClubCardsView }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCardId, setActiveCardId] = useState();
  console.log('data', data);
  const profileClubCard = useMemo(
    () =>
      data?.map(item => ({
        bgImg: item?.card?.image?.url,
        profileName: item?.profile?.name,
        cardName: item?.card?.name,
        cardDiscount: item?.card?.cardDiscount,
        openUntill: formattedExpirationDate(item.openUntill),
        logoSrc: item?.card?.event?.EventAttachment?.filter(
          attachment => attachment.type === 'LOGO',
        )[0]?.imageUrl,
        displayLogo: item?.card?.displayLogo,
        profile: {
          location:
            item?.profile?.town && item?.profile?.country
              ? `${item?.profile?.town}, ${item?.profile?.country}`
              : item?.profile?.country
                ? `${item?.profile?.country}`
                : item?.profile?.town
                  ? `${item?.profile?.town}`
                  : '',
          profileId: item?.profileId?.toString(),
          profileName: item.profile?.name,
          profileLogo: item?.profile?.avatar?.url,
          createdAt: standartDate(item.createdAt),
          openUntill: standartDate(item.openUntill),
          cardNumber: item?.cardId?.toString(),
          cardName: item.card?.name,
        },
      })),
    [data],
  );
  return (
    <div className="fixed top-0 z-[1001] h-full w-full max-w-[768px] bg-white">
      <div className="scrollable-container h-full">
        <div className="global-container">
          <div className="scrollable-container max-h-full">
            <BackButton onClick={() => setShowProfileClubCardsView(false)} />
            <div
              className="container"
              style={{ paddingTop: px(10), paddingLeft: px(0), paddingRight: px(0) }}
            >
              <div style={{ paddingBottom: px(80) }}>
                <p
                  style={{
                    fontSize: px(32),
                    lineHeight: px(32),
                    paddingTop: px(26),
                    paddingBottom: px(5),
                  }}
                  className="text-center font-light"
                >
                  Карты <br /> клубные
                </p>

                <p
                  className="text-center font-normal"
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                  }}
                >
                  Виртуальные карты лояльности для постоянных гостей.
                </p>
                {profileClubCard?.length > 0 ? (
                  <>
                    <div
                      className="w-full"
                      style={{
                        padding: `${px(16)} ${px(15)} ${px(0)} ${px(15)}`,
                      }}
                    >
                      <FooterSlider
                        slidesPerView={2}
                        gap={20}
                        cards
                        pagination
                        onRealIndexChange={elem => {
                          setActiveIndex(elem);
                        }}
                        centeredSlides
                      >
                        {profileClubCard?.map(item => (
                          <SwiperSlide key={item?.id} className="swiper-slide">
                            <div className="flex w-full justify-center ">
                              <LoyalCard
                                color="#fff"
                                data={{
                                  bgImg: item?.bgImg,
                                  ownerName: item?.profileName,
                                  cardType: item?.cardName,
                                  percent: item?.cardDiscount,
                                  openUntill: item?.openUntill,
                                  logo: {
                                    logoSrc: item?.logoSrc,
                                    showLogo: item?.displayLogo,
                                  },
                                }}
                              />
                            </div>
                          </SwiperSlide>
                        ))}
                      </FooterSlider>
                    </div>
                    <div
                      style={{
                        gap: px(10),
                        marginTop: px(20),
                        paddingRight: px(15),
                        paddingLeft: px(15),
                        paddingBottom: px(19),
                      }}
                      className="flex flex-col"
                    >
                      <LoyaltyCard
                        key={profileClubCard?.[activeIndex]?.id}
                        data={{
                          location: profileClubCard?.[activeIndex]?.profile?.location,
                          profileId: profileClubCard?.[activeIndex]?.profile?.profileId,
                          profileName: profileClubCard?.[activeIndex]?.profile?.profileName,
                          profileLogo: profileClubCard?.[activeIndex]?.profile?.profileLogo,
                          createdAt: profileClubCard?.[activeIndex]?.profile?.createdAt,
                          openUntill: profileClubCard?.[activeIndex]?.profile?.openUntill,
                          cardNumber: profileClubCard?.[activeIndex]?.profile?.cardNumber,
                          cardName: profileClubCard?.[activeIndex]?.profile?.cardName,
                        }}
                        type={profileClubCard?.[activeIndex]?.profile?.cardName}
                        onChangeCardId={() =>
                          setActiveCardId(
                            addLeadingZeros(profileClubCard?.[activeIndex]?.id?.toString()),
                          )
                        }
                        activeCardId={activeCardId}
                      />
                    </div>
                  </>
                ) : (
                  <div
                    style={{
                      paddingTop: px(20),
                    }}
                  >
                    <p
                      style={{
                        fontSize: px(20),
                        lineHeight: px(26),
                      }}
                      className="text-center font-normal opacity-50"
                    >
                      Карты не найдены
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileClubCardsViewModal;
