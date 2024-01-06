import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { AccessSettings, Button, Checkbox, Dropdown, RoundedButton, Sector, SectorModal } from '../../components';
import { DraggableModal } from '../../components/draggable-modal';
import { Icon } from '../../components/Icon';
import { StyledInput } from '../../components/styled-input';
import { px } from '../../constants/Px';
import { authSelector } from '../../selectors/auth';
import { TypesIcon } from '../../types/TypesIcon';

const data = [{ id: 1, title: 'Бобровый пруд' }];

const sectorModal = [
  {
    id: 100,
    price: '12470',
    type: TypesIcon.SECTOR,
    sectorNumber: 1,
    discount: 40,
  },
  {
    id: 101,
    price: '12470',
    type: TypesIcon.SECTOR,
    sectorNumber: 2,
  },
  {
    id: 102,
    price: '10650',
    type: TypesIcon.BUILDING,
    sectorNumber: 3,
  },
];

export const OfferMenuPage = () => {
  const navigate = useNavigate();
  const [isLocked, setIsLocked] = useState(false);
  const [showCreateLocation, setShowCreateLocation] = useState(false);
  const [showAccess, setShowAccess] = useState(false);
  const auth = useSelector(authSelector);
  const [locationTitle, setLocationTitle] = useState('');

  const changeLocationTitle = e => {
    setLocationTitle(e.target.value);
  };

  const handleKeyPress = e => {
    if (e.key === 'Enter') {
      // передача новой локации и получение всех локаций
      data.push({ id: 2, title: locationTitle });
      setLocationTitle('');
    }
    // setLocationTitle(e.target.value);
  };

  const handleNavigateBack = () => {
    navigate(-1);
  };

  const toggleLockClass = () => {
    setIsLocked(!isLocked);
  };

  useEffect(() => {
    if (!auth) navigate('/login');
  }, []);

  return (
    <>
      <div className="home-add-popup-container" style={{ height: px(60) }}>
        <div className="home-add-popup-container-overflow" style={{ height: px(60) }}>
          <div className="home-add-popup-content">
            <p className="absolute w-full text-center leading-[27px]" style={{ top: px(21) }}>
              Предложения
            </p>
            <div
              className="search-menu-item-preferences-close"
              onClick={handleNavigateBack}
              aria-hidden
            >
              <Icon type={TypesIcon.CLOSE} width={px(17)} height={px(17)} viewBox="0 0 17 17" />
            </div>
          </div>
        </div>
      </div>
      <section
        style={{
          position: 'relative',
          zIndex: 5,
          minWidth: px(320),
          height: px(488),
        }}
      >
        <div>
          <img
            src="/offer-menu.png"
            alt="cover"
            style={{
              position: 'absolute',
              top: px(-80),
              width: px(320),
              height: px(568),
            }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            top: px(86),
            left: px(147),
            zIndex: 6,
          }}
        >
          <Icon type={TypesIcon.OFFERMENU} width={px(27)} height={px(30)} viewBox="0 0 27 30" />
        </div>
        <div
          style={{
            position: 'absolute',
            width: px(270),
            height: px(270),
            left: px(25),
            top: px(154),
            zIndex: 6,
          }}
        >
          <img
            src="/offer-menu-border.png"
            alt="border"
            style={{
              width: px(270),
              height: px(270),
            }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            width: px(146),
            top: px(193),
            left: px(88),
            zIndex: 6,
          }}
        >
          <p
            className="font-normal text-white"
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            Москоу Кантр…
          </p>
          <p
            className="text-center text-white"
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            ID: 7579086
          </p>
        </div>
        <div
          style={{
            position: 'absolute',
            top: px(249),
            left: px(120),
            zIndex: 6,
          }}
        >
          <img
            src="/offer-menu-image.png"
            alt="map"
            style={{
              width: px(80),
              height: px(80),
            }}
          />
        </div>

        <RoundedButton
          bgShadow
          className="absolute"
          style={{ top: px(297), left: px(55), zIndex: 6 }}
        >
          <Icon
            onClick={() => {
              setShowCreateLocation(true);
            }}
            type={TypesIcon.ADDPLUS}
            viewBox="0 0 26.95 26.95"
            width={px(26.95)}
            height={px(26.95)}
            fill="#0A84FE"
          />
        </RoundedButton>

        <RoundedButton
          bgShadow
          className="absolute"
          style={{ top: px(346), left: px(102), zIndex: 6, backgroundColor: '#39CA1C' }}
        >
          <Icon
            onClick={() => {}}
            type={TypesIcon.PENSIL}
            viewBox="0 0 18.51 23.873"
            width={px(18.51)}
            height={px(23.873)}
            fill="#FFFFFF"
          />
        </RoundedButton>
        <RoundedButton
          bgShadow
          className="absolute"
          style={{ top: px(346), left: px(169), zIndex: 6 }}
        >
          <Icon
            onClick={() => {
              // временно
              setShowAccess(true);
            }}
            type={TypesIcon.ACCESS}
            viewBox="0 0 24.703 26.238"
            width={px(24.703)}
            height={px(26.238)}
            fill="#0A84FE"
          />
        </RoundedButton>
        <RoundedButton
          bgShadow
          className="absolute"
          style={{ top: px(297), left: px(216), zIndex: 6 }}
        >
          <Icon
            onClick={() => {}}
            type={TypesIcon.PRICE}
            viewBox="0 0 23.355 26.228"
            width={px(23.355)}
            height={px(26.228)}
            fill="#0A84FE"
          />
        </RoundedButton>
      </section>
      {showCreateLocation && (
        <DraggableModal
          setShowAdPopup={setShowCreateLocation}
          toggleLockClass={toggleLockClass}
          show={showCreateLocation}
          onClose={() => {
            setShowCreateLocation(false);
          }}
        >
          <div>
            <p
              className="mb-[20px] text-center"
              style={{
                paddingTop: px(5),
                marginBottom: px(30),
              }}
            >
              Предложения
            </p>
            <div className="container">
              <p
                style={{
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                Создать локацию
              </p>
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  marginBottom: px(48),
                }}
              >
                Добавляйте водоемы, объекты, места отдыха и структуру для бронирования
              </p>
              <div style={{ marginBottom: px(10) }}>
                <StyledInput
                  value={locationTitle}
                  title="Название места"
                  placeholder="ХХХХХХХХ"
                  onChange={e => changeLocationTitle(e)}
                  onKeyDown={e => handleKeyPress(e)}
                />
              </div>
              {data?.map(item => (
                <button
                  className="location-button"
                  key={item.id}
                  type="button"
                  // onClick={} - устанавливает текущую локацию и открываем другую DraggableModal
                  style={{
                    width: px(290),
                    height: px(60),
                    paddingLeft: px(18),
                    marginBottom: px(10),
                    fontSize: px(20),
                    fontWeight: 400,
                    textAlign: 'left',
                  }}
                >
                  {item.title}
                </button>
              ))}

              <button
                type="button"
                // onClick={} - устанавливает текущую локацию и открываем другую DraggableModal
                style={{
                  width: px(290),
                  height: px(60),
                  paddingLeft: px(18),
                  marginBottom: px(10),
                  border: '1px solid rgba(0, 0, 0, 0.3)',
                  fontSize: px(20),
                  fontWeight: 400,
                  textAlign: 'left',
                }}
              >
                Общая территория
              </button>
            </div>
          </div>
        </DraggableModal>
      )}
      {showAccess && (
        <DraggableModal
          setShowAdPopup={setShowAccess}
          /* toggleLockClass={toggleLockClass} */
          show={showAccess}
          onClose={() => {
            setShowAccess(false);
          }}
        >
          <div style={{ overflowY: 'auto', height: '100%', paddingBottom: px(30) }}>
            <p
              className="mb-[20px] text-center"
              style={{
                paddingTop: px(5),
                marginBottom: px(22),
              }}
            >
              Допуск. Условия
            </p>
            <div className="container flex justify-between" style={{ marginBottom: px(20) }}>
              <div
                style={{
                  width: px(90),
                  height: px(222),
                  border: '1px solid black',
                  borderRadius: px(15),
                  backgroundColor: '#082341',
                  paddingTop: px(20),
                  paddingBottom: px(10),
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    paddingRight: px(19.9),
                    paddingLeft: px(19.9),
                    height: px(43),
                    marginBottom: px(12),
                  }}
                >
                  <Icon
                    type={TypesIcon.FISH}
                    viewBox="0 0 50.226 22.966"
                    width={px(50.226)}
                    height={px(22.966)}
                  />
                </div>
                <p style={{ fontSize: px(10), lineHeight: px(14), color: 'white' }}>МОСТИК</p>
                <p
                  style={{
                    fontSize: px(10),
                    lineHeight: px(14),
                    color: 'white',
                    marginTop: px(-1),
                  }}
                >
                  НАВЕС
                </p>
                <p
                  style={{
                    fontSize: px(10),
                    lineHeight: px(14),
                    color: 'white',
                    marginTop: px(-1),
                  }}
                >
                  ДОМИК
                </p>
                <p
                  style={{
                    fontSize: px(10),
                    lineHeight: px(14),
                    color: 'white',
                    marginTop: px(-1),
                  }}
                >
                  FREE ZONE
                </p>
                <p
                  style={{
                    fontSize: px(10),
                    lineHeight: px(14),
                    color: 'white',
                    marginTop: px(-1),
                  }}
                >
                  ...
                </p>
                <p
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                    color: 'white',
                    marginTop: px(10),
                    marginBottom: px(10),
                  }}
                >
                  РЫБАЛКА
                </p>
                <div style={{ display: 'inline-block', paddingLeft: px(10) }}>
                  <Checkbox checked={true} onChange={() => {}} />
                </div>
              </div>

              <div
                style={{
                  width: px(90),
                  height: px(222),
                  border: '1px solid black',
                  borderRadius: px(15),
                  backgroundColor: '#082341',
                  paddingTop: px(20),
                  paddingBottom: px(10),
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    paddingRight: px(36),
                    paddingLeft: px(36),
                    height: px(43),
                    marginBottom: px(12),
                  }}
                >
                  <Icon
                    type={TypesIcon.RELAX}
                    viewBox="0 0 17.987 42.916"
                    width={px(17.987)}
                    height={px(42.916)}
                  />
                </div>
                <p style={{ fontSize: px(10), lineHeight: px(14), color: 'white' }}>ОТЕЛЬ</p>
                <p
                  style={{
                    fontSize: px(10),
                    lineHeight: px(14),
                    color: 'white',
                    marginTop: px(-1),
                  }}
                >
                  КОТТЕДЖ
                </p>
                <p
                  style={{
                    fontSize: px(10),
                    lineHeight: px(14),
                    color: 'white',
                    marginTop: px(-1),
                  }}
                >
                  БЕСЕДКА
                </p>
                <p
                  style={{
                    fontSize: px(10),
                    lineHeight: px(14),
                    color: 'white',
                    marginTop: px(-1),
                  }}
                >
                  БАНЯ, САУНА
                </p>
                <p
                  style={{
                    fontSize: px(10),
                    lineHeight: px(14),
                    color: 'white',
                    marginTop: px(-1),
                  }}
                >
                  ...
                </p>
                <p
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                    color: 'white',
                    marginTop: px(10),
                    marginBottom: px(10),
                  }}
                >
                  ОТДЫХ
                </p>
                <div style={{ display: 'inline-block', paddingLeft: px(10) }}>
                  <Checkbox checked={false} onChange={() => {}} />
                </div>
              </div>

              <div
                style={{
                  width: px(90),
                  height: px(222),
                  border: '1px solid black',
                  borderRadius: px(15),
                  backgroundColor: '#082341',
                  paddingTop: px(20),
                  paddingBottom: px(10),
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    paddingRight: px(16.5),
                    paddingLeft: px(21.1),
                    height: px(43),
                    marginBottom: px(12),
                  }}
                >
                  <Icon
                    type={TypesIcon.BOAT}
                    viewBox="0 0 52.429 42.517"
                    width={px(52.429)}
                    height={px(42.517)}
                  />
                </div>
                <p style={{ fontSize: px(10), lineHeight: px(14), color: 'white' }}>ЛОДКА</p>
                <p
                  style={{
                    fontSize: px(10),
                    lineHeight: px(14),
                    color: 'white',
                    marginTop: px(-1),
                  }}
                >
                  СНАСТИ
                </p>
                <p
                  style={{
                    fontSize: px(10),
                    lineHeight: px(14),
                    color: 'white',
                    marginTop: px(-1),
                  }}
                >
                  ПРИКОРМКА
                </p>
                <p
                  style={{
                    fontSize: px(10),
                    lineHeight: px(14),
                    color: 'white',
                    marginTop: px(-1),
                  }}
                >
                  ОБОРУДОВАНИЕ
                </p>
                <p
                  style={{
                    fontSize: px(10),
                    lineHeight: px(14),
                    color: 'white',
                    marginTop: px(-1),
                  }}
                >
                  ...
                </p>
                <p
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                    color: 'white',
                    marginTop: px(10),
                    marginBottom: px(10),
                  }}
                >
                  УСЛУГИ
                </p>
                <div style={{ display: 'inline-block', paddingLeft: px(10) }}>
                  <Checkbox checked={false} onChange={() => {}} />
                </div>
              </div>
            </div>

            <div className="container" style={{ marginBottom: px(20) }}>
              <div
                style={{
                  width: px(90),
                  height: px(90),
                  border: '1px solid black',
                  borderRadius: px(15),
                  paddingTop: px(15),
                  paddingBottom: px(15),
                  paddingLeft: px(12),
                  paddingRight: px(12),
                }}
              >
                <div
                  className="flex justify-center"
                  style={{ opacity: 0.5, marginBottom: px(4.4) }}
                >
                  <Icon
                    type={TypesIcon.ACCESS}
                    viewBox="0 0 24.703 26.238"
                    width={px(24.703)}
                    height={px(26.238)}
                    fill="#000000"
                  />
                </div>
                <p
                  style={{
                    opacity: 0.5,
                    textAlign: 'center',
                    fontSize: px(20),
                    lineHeight: px(27),
                  }}
                >
                  Допуск
                </p>
              </div>
            </div>

            <Dropdown title="Пруд бобровый" />
            {/* <section className='container'>
              <div>
                <p>A</p>
              </div>
              <div className='flex flex-wrap' style={{ gap: px(10) }}>
                {sectorModal?.map(item => (
                  <Sector
                    key={item?.id}
                    sectorNumber={item?.sectorNumber}
                    discount={item?.discount}
                    type={item?.type}
                    price={item?.price}
                  />
                ))}
              </div>
              <div>
                <div className='flex justify-between'>
                  <p>Допуск</p>
                  <div><button>скрыть</button></div>
                </div>
                <p>Выберите периоды. Установите права и условия:</p>


                <div>
                  <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
                    Период
                  </p>
                  <p
                    style={{ fontSize: px(15), lineHeight: px(20), marginBottom: px(4) }}
                    className="font-normal"
                  >
                    Указать время действия
                  </p>

                  <div className="flex items-end justify-between" style={{ marginBottom: px(28) }}>
                    <p
                      style={{ fontSize: px(15), lineHeight: px(20), opacity: 0.5 }}
                      className="font-normal"
                    >
                      День недели
                    </p>
                    <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
                      Будни
                    </p>
                  </div>
                  <div
                    className="flex"
                    style={{
                      gap: px(10),
                      marginBottom: px(31),
                      paddingLeft: px(6.5),
                      paddingRight: px(6.5),
                    }}
                  >
                    <div className='flex flex-col items-center' style={{ gap: px(20) }}>
                      <p style={{ fontSize: px(10), lineHeight: px(14) }}>п</p>
                      <div>
                        <Checkbox checked={false} onChange={() => {}} margin="0" />
                      </div>
                    </div>
                    <div className='flex flex-col items-center' style={{ gap: px(20) }}>
                      <p style={{ fontSize: px(10), lineHeight: px(14) }}>в</p>
                      <div>
                        <Checkbox checked={false} onChange={() => {}} margin="0" />
                      </div>
                    </div>
                    <div className='flex flex-col items-center' style={{ gap: px(20) }}>
                      <p style={{ fontSize: px(10), lineHeight: px(14) }}>с</p>
                      <div>
                        <Checkbox checked={false} onChange={() => {}} margin="0" />
                      </div>
                    </div>
                    <div className='flex flex-col items-center' style={{ gap: px(20) }}>
                      <p style={{ fontSize: px(10), lineHeight: px(14) }}>ч</p>
                      <div>
                        <Checkbox checked={false} onChange={() => {}} margin="0" />
                      </div>
                    </div>
                    <div className='flex flex-col items-center' style={{ gap: px(20) }}>
                      <p style={{ fontSize: px(10), lineHeight: px(14) }}>п</p>
                      <div>
                        <Checkbox checked={false} onChange={() => {}} margin="0" />
                      </div>
                    </div>
                    <div className='flex flex-col items-center' style={{ gap: px(20) }}>
                      <p style={{ fontSize: px(10), lineHeight: px(14) }} className="font-normal">
                        с
                      </p>
                      <div>
                        <Checkbox checked={false} onChange={() => {}} margin="0" />
                      </div>
                    </div>
                    <div className='flex flex-col items-center' style={{ gap: px(20) }}>
                      <p style={{ fontSize: px(10), lineHeight: px(14) }} className="font-normal">
                        в
                      </p>
                      <div>
                        <Checkbox checked={false} onChange={() => {}} margin="0" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-end justify-between" style={{ marginBottom: px(28) }}>
                    <p
                      style={{ fontSize: px(15), lineHeight: px(20), opacity: 0.5 }}
                      className="font-normal"
                    >
                      День недели
                    </p>
                    <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
                      Выходные
                    </p>
                  </div>
                  <div
                    className="flex"
                    style={{
                      gap: px(10),
                      marginBottom: px(31),
                      paddingLeft: px(6.5),
                      paddingRight: px(6.5),
                    }}
                  >
                    <div className='flex flex-col items-center' style={{ gap: px(20) }}>
                      <p style={{ fontSize: px(10), lineHeight: px(14) }}>п</p>
                      <div>
                        <Checkbox checked={false} onChange={() => {}} margin="0" />
                      </div>
                    </div>
                    <div className='flex flex-col items-center' style={{ gap: px(20) }}>
                      <p style={{ fontSize: px(10), lineHeight: px(14) }}>в</p>
                      <div>
                        <Checkbox checked={false} onChange={() => {}} margin="0" />
                      </div>
                    </div>
                    <div className='flex flex-col items-center' style={{ gap: px(20) }}>
                      <p style={{ fontSize: px(10), lineHeight: px(14) }}>с</p>
                      <div>
                        <Checkbox checked={false} onChange={() => {}} margin="0" />
                      </div>
                    </div>
                    <div className='flex flex-col items-center' style={{ gap: px(20) }}>
                      <p style={{ fontSize: px(10), lineHeight: px(14) }}>ч</p>
                      <div>
                        <Checkbox checked={false} onChange={() => {}} margin="0" />
                      </div>
                    </div>
                    <div className='flex flex-col items-center' style={{ gap: px(20) }}>
                      <p style={{ fontSize: px(10), lineHeight: px(14) }}>п</p>
                      <div>
                        <Checkbox checked={false} onChange={() => {}} margin="0" />
                      </div>
                    </div>
                    <div className='flex flex-col items-center' style={{ gap: px(20) }}>
                      <p style={{ fontSize: px(10), lineHeight: px(14) }} className="font-normal">
                        с
                      </p>
                      <div>
                        <Checkbox checked={false} onChange={() => {}} margin="0" />
                      </div>
                    </div>
                    <div className='flex flex-col items-center' style={{ gap: px(20) }}>
                      <p style={{ fontSize: px(10), lineHeight: px(14) }} className="font-normal">
                        в
                      </p>
                      <div>
                        <Checkbox checked={false} onChange={() => {}} margin="0" />
                      </div>
                    </div>
                  </div>




                </div>
              </div>
            </section> */}
            <AccessSettings />
            <div className='container' >
              <Button
                marginTop={0}
                borderRadius={0}
                height={60}
                className="w-full"
                onClick={() => {
                  setResultsListOpen(true);
                  handleNavigate();
                }}
              >
                Создать новую группу
              </Button>
            </div>
          </div>
        </DraggableModal>
      )}
    </>
  );
};
