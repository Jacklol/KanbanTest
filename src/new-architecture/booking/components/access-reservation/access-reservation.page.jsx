import { cardHolderFind } from '@api/card-holder';
import Elips from '@assets/images/elips.png';
import { COLORS } from '@colors';
import { Checkbox } from '@components';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import { isObject } from 'lodash';
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { authActiveIdSelector } from '@/selectors/auth';

import { Icon } from '../../../shared';
import { IMPORTANT_RULES_ARRAY } from '../../constants/types';
import { useBooking } from '../../hooks';
import { Header } from '../../shared/header';

export const AccessReservation = () => {
  const location = useLocation();

  const [userCartHolder, setUserCartHolder] = useState(null);
  const activeId = useSelector(authActiveIdSelector);
  const [inputValue, setInputValue] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const {
    setData: setBooking,
    data: { locations, object, selectedLocationId, selectedSectorId, user, filterData },
  } = useBooking();

  const isUserOwnerObject = useMemo(() => object?.createdById === user?.id, [user, object]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const { departure, recommends, sportAchivments } = user ?? {};

  useLayoutEffect(() => {
    if (selectedSectorId && selectedLocationId) {
      localStorage.setItem('selected_location_id', Number(selectedLocationId));
      localStorage.setItem('selected_sector_id', Number(selectedSectorId));
    }
    if (filterData) {
      localStorage.setItem('filterData', JSON.stringify(filterData));
    }
    if (locations) {
      localStorage.setItem('locations', JSON.stringify(locations));
    }
  }, [selectedSectorId, selectedLocationId]);

  useLayoutEffect(() => {
    if (!selectedSectorId && !selectedLocationId) {
      setBooking({
        selectedLocationId: Number(localStorage.getItem('selected_location_id')),
        selectedSectorId: Number(localStorage.getItem('selected_sector_id')),
        filterData: JSON.parse(localStorage.getItem('filterData')),
        locations: JSON.parse(localStorage.getItem('locations')),
      });
    }
  }, [locations]);

  const userHaveClubCart = useMemo(
    () =>
      isObject(object?.ClubCards?.find(item => userCartHolder?.find(el => el.card.id === item.id))),
    [object, userCartHolder],
  );

  const selectedLocations = useMemo(
    () => locations?.find(item => item.id === selectedLocationId),
    [selectedLocationId],
  );

  const selectedSector = useMemo(
    () => selectedLocations?.sections?.find(item => item.id === selectedSectorId),
    [selectedLocationId],
  );

  const userAchivments = useMemo(() => {
    const allOwanceSectionGroups = selectedLocations?.allowanceSectionGroups;
    const selectedAllowanceGroup = allOwanceSectionGroups?.find(
      item => item.id === selectedSector?.sectionAllowanceGroupId,
    );

    const foundRequired = type => !!selectedAllowanceGroup?.booking.find(item => item === type);

    return [
      {
        required: foundRequired('tripsPhoto'),
        type: 'tripsPhoto',
        label: 'Фото ваших выездов',
        value: departure?.images?.length > 0,
      },
      {
        required: foundRequired('card'),
        type: 'card',
        label: 'Клубная Карта',
        value: userHaveClubCart,
      },
      {
        required: foundRequired('recomendation'),
        type: 'recomendation',
        label: 'Рекомендации',
        value: recommends?.length > 0,
      },
      {
        required: foundRequired('team'),
        type: 'team',
        label: 'Спортивная команда',
        value: sportAchivments?.team?.length > 0,
      },
      {
        required: foundRequired('club'),
        type: 'club',
        label: 'Спортивный клуб',
        value: sportAchivments?.club?.length > 0,
      },
      {
        required: foundRequired('book'),
        type: 'book',
        label: 'Книжка спортсмена',
        value: !!sportAchivments?.image?.id,
      },
    ];
  }, [
    departure?.images?.length,
    recommends?.length,
    selectedLocations?.allowanceSectionGroups,
    selectedSector?.sectionAllowanceGroupId,
    sportAchivments?.club?.length,
    sportAchivments?.image?.id,
    sportAchivments?.team?.length,
    userHaveClubCart,
  ]);

  console.log('sas', userAchivments);

  const isAllRulesComplies = useMemo(() => {
    const userAchivmentsFound = userAchivments?.filter(item => item.required === true);
    return !userAchivmentsFound?.some(item => item.required !== item.value);
  }, [userAchivments, inputValue]);

  const userAchivmentsRef = useRef(userAchivments);

  const selectedLocationData = useMemo(
    () => locations?.find(item => item.id === selectedLocationId),
    [selectedLocationId],
  );

  const selectedAllowanceSectionGroupsId = useMemo(
    () =>
      selectedLocationData?.sections?.find(item => item.id === selectedSectorId)
        ?.sectionAllowanceGroupId,
    [selectedLocationId, selectedSectorId],
  );

  useEffect(() => {
    userAchivmentsRef.current = userAchivmentsRef.current.map(achivment => {
      const allowanceSectionGroups = selectedLocationData?.allowanceSectionGroups?.find(
        item => item.id === selectedAllowanceSectionGroupsId,
      );

      const { booking } = allowanceSectionGroups ?? {};
      const found = booking?.find(item => item === achivment.type) ?? false;

      return {
        ...achivment,
        required: !!found,
      };
    });
  }, [selectedLocationId, selectedSectorId]);

  const disabledButtonSubmit = useMemo(() => {
    // Owner should always be allowed to submit
    if (isUserOwnerObject) {
      return false;
    }

    if (inputValue) {
      if (!selectedAllowanceSectionGroupsId) {
        return false;
      }
      const isUserAdmin = !!user?.EventAdmin.find(
        adminAccount => adminAccount.adminId === user?.id,
      );
      if (isUserOwnerObject || isUserAdmin) return false;
      return !isAllRulesComplies;
    }

    return !inputValue;
  }, [
    isUserOwnerObject,
    selectedAllowanceSectionGroupsId,
    userHaveClubCart,
    inputValue,
    isAllRulesComplies,
  ]);

  useLayoutEffect(() => {
    // TODO: refactoring set cardHolder to bookingContext on booking page ore service
    if (user?.id && user?.phone) {
      cardHolderFind({
        profileId: user.id,
        phone: user.phone,
      })
        .then(cart => {
          if (cart?.data) {
            console.log(
              "cart?.data.filter(item => item?.status === 'ACTIVE')",
              cart?.data.filter(item => item?.status === 'ACTIVE'),
            );

            setUserCartHolder(cart?.data.filter(item => item?.status === 'ACTIVE'));
          }
        })
        .catch(error => console.error('error card:', error));
    }
  }, [user]);

  const ownerPaymentLink = localStorage.getItem('ownerPaymentLink');
  const paymentLink = localStorage.getItem('paymentLink');

  const getBackLocation = id =>
    ownerPaymentLink || paymentLink ? `/booking/${id}/filter` : `/booking/${id}/sector-selection`;

  const onBackButtonClick = () => {
    const currentObjectId = object?.id || pathname.split('/')?.[2];
    if (currentObjectId) {
      const backLocation = getBackLocation(currentObjectId);
      navigate(backLocation);
    }
  };

  const onSubmit = () => {
    navigate(`/booking/${object?.id}/bookable-object/preview`, {
      state: { previewObjectData: location.state?.previewObjectData },
    });
  };

  return (
    <main>
      <Header
        style={{ position: 'fixed', top: 0, paddingTop: px(10), marginTop: 0 }}
        backHandler={onBackButtonClick}
      />
      <div
        style={{
          paddingRight: px(15),
          paddingLeft: px(15),
          marginTop: px(86),
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div
            style={{
              width: px(190),
              height: px(64),
              marginBottom: px(filterData?.configTariff?.isCaughtValue ? 6 : 14),
            }}
          >
            {filterData?.configTariff?.isCaughtValue ? (
              <h1 style={{ fontSize: px(32), textAlign: 'left', fontWeight: 300 }}>
                Принципы ловли рыбы
              </h1>
            ) : (
              <div
                className="flex-column justify-centers flex"
                style={{
                  marginBottom: px(27),
                }}
              >
                <h1
                  style={{
                    fontSize: px(32),
                    textAlign: 'left',
                    fontWeight: 300,
                    marginBottom: px(6),
                  }}
                >
                  Я бронирую
                </h1>
                <p
                  style={{
                    fontSize: px(15),
                    lineHeight: px(18),
                    fontWeight: 400,
                  }}
                >
                  рыбалку, отдых, услугу
                </p>
              </div>
            )}
          </div>
          <div className="flex justify-center">
            <div
              style={{
                width: px(50),
                height: px(50),
                borderRadius: '50%',
                marginRight: px(8),
              }}
            >
              <Icon
                type={TypesIcon.ERRORATTENTION}
                viewBox="0 0 68 68"
                width={px(68)}
                height={px(68)}
              />
            </div>
          </div>

          {filterData?.configTariff?.isCaughtValue && (
            <div>
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(18),
                  fontWeight: 400,
                  marginBottom: px(24),
                }}
              >
                на спортивных водоемах и прудах с тарифом «поймал - отпусти»
              </p>
            </div>
          )}
        </div>
        <div>
          <h4 style={{ marginBottom: px(13), fontSize: px(20), fontWeight: 400 }}>
            Важные правила:
          </h4>
          <div
            style={{
              marginBottom: px(filterData?.configTariff?.isCaughtValue ? 27 : 29),
              marginLeft: px(-15),
              paddingLeft: px(15),
              marginRight: px(-15),
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div
                style={{
                  width: px(20),
                  height: px(10),
                  borderRadius: px(15),
                  overflow: 'hidden',
                }}
              >
                <img
                  src={`${Elips}`}
                  alt="elips-alt"
                  style={{ objectFit: 'cover', width: px(10), height: px(10) }}
                />
              </div>
              <p
                style={{
                  width: px(filterData?.configTariff?.isCaughtValue ? 270 : 261),
                  fontSize: px(15),
                  fontWeight: 400,
                  lineHeight: px(18),
                }}
              >
                Заполнить в Личном кабинете свою
                {isUserOwnerObject && object?.id === activeId ? (
                  ' Регистрационную карту'
                ) : (
                  <Link
                    style={{
                      display: 'inline-block',
                      fontSize: px(15),
                      color: COLORS.blueVivid,
                      fontWeight: 400,
                      lineHeight: px(18),
                    }}
                    to="/profile/edit#registration-card"
                    state={{
                      navigateBack: `/booking/${object?.id}/access-reservation`,
                      previewObjectData: location.state?.previewObjectData,
                    }}
                  >
                    Регистрационную карту
                  </Link>
                )}
                &nbsp;если у вас недостает необходимых данных. На этом водоеме и/или секторе
                доступно бронирование при наличии:
              </p>
            </div>
          </div>
          {userAchivments.map(el => (
            <div key={el.label}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: px(23),
                  paddingRight: px(8),
                }}
              >
                <span
                  style={{
                    fontSize: px(15),
                    fontWeight: 400,
                    // Do not highlight in red for object owners
                    color: !isUserOwnerObject && el.required && !el.value ? '#FF0A0A' : 'black',
                  }}
                >
                  {el.label}
                </span>
                {el.value ? (
                  <div
                    style={{ width: px(17), height: px(17), backgroundColor: COLORS.blueVivid }}
                  />
                ) : el.required ? (
                  <div
                    style={{
                      width: px(17),
                      height: px(17),
                      borderWidth: 1,
                      // Use black border for object owners
                      borderColor: isUserOwnerObject ? 'black' : '#FF0A0A',
                    }}
                  />
                ) : (
                  <div
                    style={{ width: px(17), height: px(17), borderWidth: 1, borderColor: 'black' }}
                  />
                )}
              </div>
            </div>
          ))}
          {isAllRulesComplies ? (
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(18),
                marginTop: px(filterData?.configTariff?.isCaughtValue ? -2 : 0),
                marginBottom: px(29),
              }}
            >
              * Красным шрифтом отмечены разделы которые необходимо заполнить, чтобы бронирование
              стало доступным. Синим цветом отмечены сведения из вашей Регистрационной карты
            </p>
          ) : null}
        </div>
        {filterData?.configTariff?.isCaughtValue ? (
          <div>
            {IMPORTANT_RULES_ARRAY.map(rule => (
              <div
                key={rule.label}
                style={{ display: 'flex', alignItems: 'center', marginBottom: px(28) }}
              >
                <div
                  style={{
                    width: px(20),
                    height: px(10),
                    borderRadius: px(15),
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={`${Elips}`}
                    alt="elips-alt"
                    style={{ objectFit: 'cover', width: px(10), height: px(10) }}
                  />
                </div>
                <p
                  style={{ width: px(267), fontSize: px(15), fontWeight: 400, lineHeight: px(18) }}
                >
                  {rule.label}
                </p>
              </div>
            ))}
          </div>
        ) : null}
        <div
          style={{ display: 'flex', alignItems: 'center', marginBottom: px(24), marginTop: px(-5) }}
        >
          <Checkbox scrollDisable checked={inputValue} onChange={setInputValue} />
          <Link
            style={{
              display: 'inline-block',
              fontSize: px(15),
              color: COLORS.blueVivid,
              fontWeight: 400,
              lineHeight: px(18),
            }}
            to={`/booking/${object?.id}/terms-and-conditions`}
          >
            Полные Условия и Правила
          </Link>
        </div>
        <button
          disabled={disabledButtonSubmit}
          style={{
            width: px(290),
            height: px(60),
            fontWeight: 400,
            marginBottom: px(60),
            backgroundColor: COLORS.blueVivid,
            color: 'white',
            fontSize: px(20),
            cursor: 'pointer',
            opacity: disabledButtonSubmit ? '50%' : '100%',
          }}
          type="button"
          onClick={onSubmit}
        >
          Согласен
        </button>
      </div>
    </main>
  );
};
