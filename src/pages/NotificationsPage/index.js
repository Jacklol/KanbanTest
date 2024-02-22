import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
// eslint-disable-next-line import/no-unresolved
import { SwiperSlide } from 'swiper/react';

import { getNotification } from '../../actions/notification';
import avatarPlaceholder from '../../assets/images/avatar-placeholder.png';
import user from '../../assets/images/jonnyDeph.jpg';
import { Banner, DateContainer, FooterSlider, HeaderWithSearch } from '../../components';
import { RegistrationCardModal } from '../../components/registration-card-modal';
import { StateContext } from '../../components/state-provider';
import { getFormatDate, getFormatDateHours } from '../../constants/Function';
import { px } from '../../constants/Px/index';
import { Icon } from '../../new-architecture/shared';
import {
  eventDateSelector,
  eventNameSelector,
  notificationEventsSelector,
  notificationSelector,
  offersSelector,
} from '../../selectors/notification';
import { TypesIcon } from '../../types/TypesIcon';

function replaceEventContent(inputText) {
  return inputText
    .replaceAll('\n', '<br>')
    .replaceAll(/\bnull\b/g, 'Не указан')
    .replaceAll(/\bDISCOUNT\b/g, 'Скидочная')
    .replaceAll(/\bCLUB\b/g, 'Клубная')
    .replaceAll(/\bPREFERENTIAL\b/g, 'Льготная');
}

export const NotificationsPage = () => {
  const navigate = useNavigate();
  const { showSearch, setShowSearch } = useContext(StateContext);
  const [registrationCardProfileId, setRegistrationCardProfileId] = useState();
  const events = useSelector(notificationEventsSelector);
  const notification = useSelector(notificationSelector);
  const offers = useSelector(offersSelector);
  const eventName = useSelector(eventNameSelector);
  const eventDate = useSelector(eventDateSelector);
  const dispatch = useDispatch();

  const [id, setId] = useState(1);
  const [eventId, setEventId] = useState(0);
  const [data, setData] = useState(notification);
  const [searchReq, setSearchReq] = useState('');
  const [registrationCardModalOpen, setRegistrationCardModalOpen] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [menuToggleOpen, setMenuToggleOpen] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    if (id === 1) {
      if (eventId === 0) {
        setData(notification);
      } else {
        setData(events?.filter(ev => ev?.eventName === eventId)[0]?.notifications);
      }
    } else {
      setData(offers);
    }
  }, [eventId, events, id, notification, offers]);
  const notificationEventItemBody = useMemo(
    () => item => ({
      cardActiveDate: item?.body?.cardActiveDate
        ? `Срок действия карты: ${item?.body?.cardActiveDate}`
        : '',
      cardName: item?.body?.cardName ? `Имя карты: ${item?.body?.cardName}` : '',
      cardReceiptConditions: item?.body?.cardReceiptConditions
        ? `Условия получения: ${item?.body?.cardReceiptConditions}`
        : '',
      cardStatus: item?.body?.cardStatus ? `Статус карты: ${item?.body?.cardStatus}%` : '',
      cardType: item?.body?.cardType
        ? `Вид карты: ${
            item?.body?.cardType === 'CLUB'
              ? 'Клубная'
              : item?.body?.cardType === 'DISCOUNT'
                ? 'Скидочная'
                : 'Льготная'
          }`
        : '',
      eventName: item?.body?.eventName ? `Объект: ${item?.body?.eventName}` : '',
      holderMessage: item?.body?.holderMessage ? `${item?.body?.holderMessage}` : '',
      holderName: item?.body?.holderName ? `Имя: ${item?.body?.holderName}` : '',
      holderSurname: item?.body?.holderSurname ? `Фамилия: ${item?.body?.holderSurname}` : '',
      holderPlastic: item?.body?.holderPlastic
        ? `Номер пластиковой карты: №${item?.body?.holderPlastic}`
        : '',
      holderProfileId: item?.body?.holderProfileId ? `ID: ${item?.body?.holderProfileId}` : '',
    }),
    [],
  );
  const handleChangeId = id => {
    setId(id);
    setEventId(0);
  };

  const handleChangeEventId = eventId => {
    setEventId(eventId);
  };

  useEffect(() => {
    dispatch(getNotification());
  }, []);
  useEffect(() => {
    console.log(registrationCardProfileId, registrationCardModalOpen);
  }, [registrationCardProfileId]);
  console.log(notification);
  return (
    <>
      <div className="global-container">
        {!menuToggleOpen && <Banner />}
        <HeaderWithSearch
          menuToggleOpen={menuToggleOpen}
          setMenuToggleOpen={setMenuToggleOpen}
          showFilter={showFilter}
          setShowFilter={setShowFilter}
          showSearch={showSearch}
          setShowSearch={setShowSearch}
          showAdd={showAdd}
          setShowAdd={setShowAdd}
          setSearchReq={setSearchReq}
        />
        <main
          style={{
            padding: `${px(11)} ${px(0)} ${px(60)} ${px(0)}`,
          }}
        >
          <div
            style={{
              gap: px(10),
              paddingLeft: px(15),
            }}
            className="flex "
          >
            <button
              aria-hidden
              type="button"
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
              className={`${id === 2 && 'opacity-50'} font-normal`}
              onClick={() => {
                handleChangeId(1);
              }}
            >
              Уведомления
            </button>
            <button
              aria-hidden
              type="button"
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
              className={`${id === 1 && 'opacity-50'} font-normal`}
              onClick={() => {
                handleChangeId(2);
              }}
            >
              Предложения
            </button>
          </div>
          <div
            style={{
              paddingTop: px(20),
              paddingBottom: px(22),
              paddingLeft: px(15),
            }}
          >
            <FooterSlider slidesPerView="auto" gap={10}>
              <SwiperSlide
                key={0}
                style={{
                  width: px(64),
                  height: px(38),
                }}
                onClick={() => handleChangeEventId(0)}
              >
                <div
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),
                    color: eventId === 0 && '#FFFFFF',
                    background: eventId === 0 && '#000000',
                    borderRadius: px(50),
                    height: px(38),
                    paddingLeft: px(15),
                  }}
                  className="flex cursor-pointer  items-center border-[1px] border-solid border-[#000000] border-opacity-30 font-normal"
                >
                  Все
                </div>
              </SwiperSlide>
              {eventName?.map((item, index) => (
                <SwiperSlide
                  key={item?.id}
                  style={{
                    width: px(153),
                    height: px(38),
                    color: eventId === item ? '#FFFFFF' : '#000000',
                    background: eventId === item ? '#000000' : '#FFFFFF',
                    borderRadius: px(50),
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    handleChangeEventId(item);
                  }}
                >
                  <div
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                      borderRadius: px(50),
                      height: px(38),
                      paddingLeft: px(15),
                    }}
                    className="cursor-pointers flex items-center border-[1px] border-solid border-[#000000] border-opacity-30 font-normal"
                  >
                    {item?.length > 8 ? `${item.slice(0, 8)}...` : item}
                  </div>
                </SwiperSlide>
              ))}
            </FooterSlider>
          </div>
          <div
            style={{
              position: 'relative',
            }}
          >
            <div className="relative flex flex-col" style={{ gap: px(10) }}>
              {data?.length ? (
                eventDate.map(itemDate => (
                  <div
                    key={data?.id}
                    style={{
                      position: 'relative',
                    }}
                  >
                    {data
                      ?.filter(item =>
                        item?.content.toLowerCase().includes(searchReq.toLowerCase()),
                      )
                      ?.filter(item => getFormatDate(item?.createdAt, true).trim() === itemDate)
                      .length > 0 ? (
                      <>
                        <DateContainer itemDate={itemDate} />
                        <div className="relative flex flex-col " style={{ gap: px(10) }}>
                          {data
                            ?.filter(item =>
                              item?.content.toLowerCase().includes(searchReq.toLowerCase()),
                            )
                            ?.filter(
                              item => getFormatDate(item?.createdAt, true).trim() === itemDate,
                            )
                            ?.map(item => (
                              <div
                                key={item?.id}
                                style={{
                                  paddingRight: px(15),
                                  paddingLeft: px(15),
                                  gap: px(10),
                                }}
                                className="flex"
                              >
                                <div
                                  style={{
                                    width: px(51),
                                    paddingTop: px(5),
                                    paddingBottom: px(14),
                                  }}
                                  className="flex flex-col justify-between"
                                >
                                  <div>
                                    <p
                                      style={{
                                        fontSize: px(15),
                                        lineHeight: px(20),
                                        color: item?.isRead ? '#000000' : '#FF0A0A',
                                      }}
                                    >
                                      {getFormatDateHours(item?.createdAt)}
                                    </p>
                                  </div>
                                  <div
                                    style={{ width: px(40), height: px(40), borderRadius: px(100) }}
                                  >
                                    {item?.notificationAvatar ? (
                                      <img
                                        alt="avatar"
                                        style={{
                                          width: px(40),
                                          height: px(40),
                                          borderRadius: px(40),
                                        }}
                                        src={`${process.env.REACT_APP_STATIC_URL}${item?.notificationAvatar}`}
                                      />
                                    ) : (
                                      <img
                                        alt="avatar"
                                        style={{
                                          width: px(40),
                                          height: px(40),
                                          borderRadius: px(40),
                                        }}
                                        src={avatarPlaceholder}
                                      />
                                    )}
                                  </div>
                                </div>
                                <div
                                  style={{
                                    paddingLeft: px(10),
                                    paddingRight: px(10),
                                    width: px(240),
                                    borderRadius: px(10),
                                  }}
                                  className="flex  flex-1 flex-col bg-[#F7F9FC]"
                                >
                                  {/* <p
                                  dangerouslySetInnerHTML={{
                                    __html: replaceEventContent(item?.content),
                                  }}
                                /> */}
                                  {/* <p
                                  aria-hidden
                                  className="cursor-pointer text-[#0A84FE] underline"
                                  onClick={() => {
                                    handleClick(item?.additionalLink);
                                  }}
                                >
                                Ок
                                </p> */}
                                  <div
                                    className="flex w-full flex-col items-start justify-start"
                                    style={{ gap: px(20) }}
                                  >
                                    <p>ЗАПРОС КАРТЫ:</p>
                                    <div className="flex w-full flex-col items-start justify-start">
                                      <p className="break-words">
                                        {notificationEventItemBody(item).eventName}
                                      </p>
                                      <p className="break-words">
                                        {notificationEventItemBody(item).cardName}
                                      </p>
                                      <p className="break-words">
                                        {notificationEventItemBody(item).cardType}
                                      </p>
                                      <p className="break-words">
                                        {notificationEventItemBody(item).cardStatus}
                                      </p>
                                      <p className="break-words">
                                        {notificationEventItemBody(item).cardReceiptConditions}
                                      </p>
                                      <p className="break-words">
                                        {notificationEventItemBody(item).cardActiveDate}
                                      </p>
                                    </div>
                                    <div className="flex w-full flex-col items-start justify-start">
                                      <h4 className="font-[400]">От кого запрос:</h4>
                                      <p>{notificationEventItemBody(item).holderName}</p>
                                      <p className="break-words text-[#0A84FE]">
                                        {notificationEventItemBody(item).holderProfileId}
                                      </p>
                                    </div>
                                    <div className="flex w-full flex-col items-start justify-start">
                                      <h4 className="font-[400]">Основание:</h4>
                                      <p className="break-words">
                                        {notificationEventItemBody(item).holderPlastic}
                                      </p>
                                    </div>
                                    <div className="flex w-full flex-col">
                                      <p className="break-words" style={{ paddingBottom: px(10) }}>
                                        Фото
                                      </p>
                                      <div
                                        className="flex w-full flex-col items-start justify-start"
                                        style={{ gap: px(10) }}
                                      >
                                        {item?.additionalLink &&
                                          item.additionalLink
                                            .split(',')
                                            .map(link => link.trim())
                                            .map(link => (
                                              <a
                                                key={link}
                                                href={`${process.env.REACT_APP_STATIC_URL}${link}`}
                                                target="_blank"
                                                className="flex w-full items-start text-[#0A84FE]"
                                                style={{ gap: px(10) }}
                                                rel="noreferrer"
                                              >
                                                <div
                                                  style={{ width: px(18.018), height: px(23.655) }}
                                                >
                                                  <Icon
                                                    type={TypesIcon.DOCUMENTFINANCE}
                                                    width={px(18.018)}
                                                    height={px(23.655)}
                                                    viewBox="0 0 18.018 23.655"
                                                  />
                                                </div>
                                                <p
                                                  style={{
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    // eslint-disable-next-line sonarjs/no-duplicate-string
                                                    display: '-webkit-box',
                                                    WebkitBoxOrient: 'vertical',
                                                    // eslint-disable-next-line sonarjs/no-duplicate-string
                                                    wordWrap: 'break-word',
                                                    WebkitLineClamp: 1,
                                                  }}
                                                >
                                                  {link.replaceAll('/uploads/', '')}
                                                </p>
                                              </a>
                                            ))}
                                      </div>
                                    </div>
                                    {notificationEventItemBody(item).holderMessage && (
                                      <div className="flex w-full flex-col items-start justify-start">
                                        <h4 className="font-[400]">Комментарий:</h4>
                                        <p className="break-words">
                                          {notificationEventItemBody(item).holderMessage}
                                        </p>
                                      </div>
                                    )}
                                    <div className="flex w-full flex-col items-start justify-start">
                                      <h4 className="font-[400]">Статус запроса:</h4>
                                      <p
                                        aria-hidden
                                        className="cursor-pointer text-[#0A84FE] underline"
                                        onClick={() =>
                                          navigate(`/present-card`, {
                                            state: {
                                              cardId: item?.cardId,
                                              profileId: item?.profileId,
                                            },
                                          })
                                        }
                                      >
                                        Принять запрос
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                        </div>
                      </>
                    ) : (
                      <div>
                        <p
                          style={{
                            fontSize: px(20),
                            lineHeight: px(26),
                          }}
                          className="whitespace-pre-wrap text-center font-normal opacity-50"
                        >
                          {`По вашему запросу ничего\nне найдено`}
                        </p>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div>
                  <p
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                    className="whitespace-pre-wrap text-center font-normal opacity-50"
                  >
                    {`По вашему запросу ничего\nне найдено`}
                  </p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
      {registrationCardModalOpen && (
        <RegistrationCardModal
          show={registrationCardModalOpen}
          profile={registrationCardProfileId}
          onClose={() => setRegistrationCardModalOpen(false)}
          title="Регистрационная Карта"
        />
      )}
    </>
  );
};
