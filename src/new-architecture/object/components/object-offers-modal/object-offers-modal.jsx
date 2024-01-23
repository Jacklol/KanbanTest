import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import offersBackground from '../../../../assets/images/offers-bg.png';
import { Icon } from '../../../../components/Icon';
import { Slider } from '../../../../components/slider';
import {
  filterObjectData,
  filterPlaceData,
  fishingFilterData,
} from '../../../../constants/Component/index';
import { galleryObjectSelector } from '../../../../selectors/get-event';
import { TypesIcon } from '../../../../types/TypesIcon';
import { sortOptions } from '../../../constants/sort-options';
import { Dropdown, Modal } from '../../../shared';
import FieldGroup from '../../../shared/field-group-view/field-group-view';
import { px } from '../../../utils';
import { useObject } from '../../hooks';
import {
  ObjectOffersCharacteristics,
  ObjectOffersIcons,
  ObjectOffersSectors,
  ObjectOffersTarifCards,
  SortModal,
} from './components';

export const ObjectOffersModal = ({
  activeTarifIndex,
  setShowSearch,
  show,
  onClose,
  title,
  eventType,
}) => {
  const [eyeOpen, setEyeOpen] = useState(true);
  const [sortOption, setSortOption] = useState(sortOptions[0]);
  const [showSortModal, setShowSortModal] = useState(false);
  const [currentSector, setCurrentSector] = useState();
  console.log('CURRENT SECTOR: >', currentSector);
  const {
    data: { locations, object, selectedLocation },
    setData: setObject,
  } = useObject();
  const locationsSelector = useMemo(
    () => locations?.filter(location => location?.type === eventType),
    [locations, eventType],
  );

  const { sections: sectors } = selectedLocation || '';
  const sortedSectors = useMemo(
    () => sectors?.sort(sortOption?.cb),
    [sortOption, selectedLocation],
  );
  const characteristicsItems = useState([
    ...filterPlaceData,
    ...filterObjectData,
    ...fishingFilterData,
  ]);
  return (
    <>
      <Modal show={show} onClose={onClose} title={title}>
        <div
          style={{
            overflowY: 'auto',
            height: '100%',
            paddingBottom: px(80),
            backgroundColor: '#000000',
          }}
        >
          <div className="relative">
            <img
              src={offersBackground}
              alt="offers-background"
              className="z-1 absolute left-0 top-0 w-full max-w-[768px]"
              style={{
                maxHeight: px(422),
              }}
            />
            <div
              className="z-2 relative w-full"
              style={{ paddingTop: px(11), paddingBottom: px(15) }}
            >
              <div
                className="flex-end relative flex w-full justify-end"
                style={{
                  paddingRight: px(15),
                  paddingLeft: px(15),
                  paddingBottom: px(7.13),
                  height: px(39),
                }}
              >
                {eyeOpen && (
                  <div
                    aria-hidden
                    onClick={() => setEyeOpen(false)}
                    className="text-[#0A84FE]"
                    style={{ paddingTop: px(15), marginRight: px(39.53) }}
                  >
                    <Icon
                      type={TypesIcon.EYEOPEN}
                      width={px(26.47)}
                      height={px(16.87)}
                      viewBox="0 0 26.47 16.87"
                    />
                  </div>
                )}
                {!eyeOpen && (
                  <div
                    aria-hidden
                    onClick={() => setEyeOpen(true)}
                    className="text-[#0A84FE]"
                    style={{ paddingTop: px(15), marginRight: px(39.53) }}
                  >
                    <Icon
                      type={TypesIcon.EYECLOSE}
                      width={px(26.47)}
                      height={px(16.87)}
                      viewBox="0 0 26.47 16.87"
                    />
                  </div>
                )}
                <div style={{ marginRight: px(42.5) }}>
                  <Icon
                    fill="#707070"
                    type={TypesIcon.SEVEN}
                    width={px(24.5)}
                    height={px(29)}
                    viewBox="0 0 24.5 29"
                  />
                </div>
                <div
                  aria-hidden
                  className="text-[#707070]"
                  style={{ marginTop: px(6) }}
                  onClick={() => {
                    setShowSortModal(true);
                  }}
                >
                  <Icon
                    type={TypesIcon.FILTER}
                    width={px(25)}
                    height={px(23.61)}
                    viewBox="0 0 25 23.61"
                  />
                </div>
              </div>
              {eyeOpen && (
                <>
                  <div style={{ paddingBottom: px(10), paddingRight: px(15), paddingLeft: px(15) }}>
                    <Dropdown
                      items={locationsSelector?.map(({ name: label, id: value }) => ({
                        label,
                        value,
                      }))}
                      value={selectedLocation?.id}
                      onChange={id =>
                        setObject({ selectedLocation: locations?.find(i => i?.id === id) })
                      }
                      light
                    />
                  </div>
                  <ObjectOffersSectors
                    sectors={sortedSectors}
                    setCurrentSector={setCurrentSector}
                  />
                  <div className="" style={{ paddingTop: px(10), paddingBottom: px(20) }}>
                    <ObjectOffersIcons currentSector={currentSector} />
                  </div>
                  <ObjectOffersTarifCards activeTarifIndex={activeTarifIndex} />
                </>
              )}
            </div>
            <div
              className="relative flex w-full flex-col items-center justify-center"
              style={{
                paddingTop: px(5),
                paddingRight: px(15),
                paddingLeft: px(15),
              }}
            >
              <div
                className="flex w-full flex-col items-center justify-center"
                style={{ gap: px(5) }}
              >
                {object?.name && <h4 className="font-[600] text-white">{object?.name}</h4>}
                {object?.country ||
                  (object?.adress && (
                    <p
                      className="text-center font-[300] text-white"
                      style={{ marginBottom: px(5), fontSize: px(10), lineHeight: px(13) }}
                    >
                      {object?.country || ''}
                      {object?.country && object?.adress && '/'}
                      {object?.address || ''}
                    </p>
                  ))}

                {selectedLocation?.name && (
                  <h4 className="uppercase text-white">{selectedLocation?.name}</h4>
                )}
                <p
                  className="font-[400] text-[#39ca1c]"
                  style={{ fontSize: px(15), lineHeight: px(20) }}
                >
                  Сектор&nbsp;{currentSector?.number}, навес
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div style={{ paddingTop: px(20) }}>
              <p
                className="container text-white"
                style={{
                  marginBottom: px(9),
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                Фото. Видео
              </p>
              <Slider
                images={object?.EventAttachment?.filter(image => image?.type === 'GALLERY')?.map(
                  filteredImage => ({
                    type: 'image',
                    src: `${process.env.REACT_APP_STATIC_URL}${filteredImage?.imageUrl}`,
                  }),
                )}
                setShowSearch={setShowSearch}
                sliderInRegistrationCard
              />
            </div>
            <div style={{ paddingTop: px(20) }}>
              <p
                className="container text-white"
                style={{
                  marginBottom: px(9),
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                На схеме
              </p>
              <Slider
                images={object?.EventAttachment?.filter(image => image?.type === 'SCHEMA')?.map(
                  filteredImage => ({
                    type: 'image',
                    src: `${process.env.REACT_APP_STATIC_URL}${filteredImage?.imageUrl}`,
                  }),
                )}
                setShowSearch={setShowSearch}
                sliderInRegistrationCard
              />
            </div>
            <div style={{ paddingTop: px(20) }}>
              <p
                className="container text-white"
                style={{
                  marginBottom: px(25),
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                Характеристики
              </p>
              <div className="container flex flex-col" style={{ gap: px(40) }}>
                <FieldGroup
                  title="Сектор"
                  items={[
                    { id: 1, label: 'Номер', pickerValue: currentSector?.number, noCheckbox: true },
                  ]}
                />
                {currentSector?.place && Object?.values(currentSector?.place).includes('true') && (
                  <FieldGroup
                    title="Место"
                    items={[
                      { id: 1, label: 'FREE ZONE', value: 'free', withNumber: true },
                      { id: 2, label: 'Мостик', value: 'bridge' },
                      { id: 3, label: 'Понтон', value: 'pontoon' },
                      { id: 4, label: 'Английский', value: 'english' },
                      { id: 5, label: 'Дикий берег', value: 'wild' },
                    ].filter(item => currentSector?.place[item.value] === 'true')}
                  />
                )}
                {currentSector?.landscape?.length > 0 && (
                  <FieldGroup
                    title="Ландшафт"
                    items={[
                      { id: 1, label: 'Поле, равнина', value: 'field' },
                      { id: 2, label: 'Редкие деревья', value: 'tree' },
                      { id: 3, label: 'Лесопосадка', value: 'trees' },
                      { id: 4, label: 'Лес', value: 'forest' },
                      { id: 5, label: 'Газон', value: 'lawn' },
                      { id: 6, label: 'Возвышенность', value: 'hill' },
                      { id: 7, label: 'Низменность', value: 'lowland' },
                    ].filter(item => currentSector?.landscape?.includes(item?.value))}
                  />
                )}
                {currentSector?.objects?.length > 0 && (
                  <FieldGroup
                    title="Условия на берегу"
                    items={[
                      { id: 1, label: 'Навес, шатер, зонт,...', value: 'tent' },
                      { id: 2, label: 'Беседка', value: 'alcove' },
                      { id: 3, label: 'Домик', value: 'house' },
                      { id: 4, label: 'Эко-Домик', value: 'ecoHouse' },
                      { id: 5, label: 'Вагончик', value: 'trailer' },
                      { id: 6, label: 'Сафари - тент,лодж,...', value: 'safari' },
                    ].filter(item => currentSector?.objects?.includes(item?.value))}
                  />
                )}
                {currentSector?.objectType &&
                  Object?.values(currentSector?.objectType).includes('true') && (
                    <FieldGroup
                      title="Тип объекта"
                      items={[
                        { id: 1, label: 'Открытый', value: 'opened' },
                        { id: 2, label: 'Закрытый', value: 'closed' },
                        {
                          id: 3,
                          label: 'Вместимость',
                          value: 'capacity',
                          withoutCheckbox: true,
                          withNumber: true,
                        },
                      ].filter(item => currentSector.objectType[item.value] === 'true')}
                    />
                  )}
                {currentSector?.conditions?.length > 0 && (
                  <FieldGroup
                    title="Удобства в объекте"
                    items={[
                      { id: 1, label: 'С проживанием', value: 'accommodation' },
                      { id: 2, label: 'Отдых с детьми', value: 'children' },
                      { id: 3, label: 'С домашними животными', value: 'pets' },
                      { id: 4, label: 'Электричество', value: 'electricityInObject' },
                      { id: 5, label: 'Кондиционер', value: 'conditioner' },
                      { id: 6, label: 'Отопление', value: 'heating' },
                      {
                        id: 7,
                        label: 'Спальное место',
                        value: 'bed',
                        pickerValue: '1',
                      },
                      { id: 8, label: 'Мебель (минимум)', value: 'furniture' },
                      { id: 9, label: 'Постельное белье', value: 'bedSheets' },
                      { id: 10, label: 'Телевизор', value: 'tv' },
                      { id: 11, label: 'Электрическая плита', value: 'plate' },
                      { id: 12, label: 'Чайник', value: 'kettle' },
                      { id: 13, label: 'Туалет', value: 'toiletInObject' },
                      { id: 14, label: 'Водопровод', value: 'water' },
                      { id: 15, label: 'Душ', value: 'shower' },
                      { id: 16, label: 'Wi-Fi', value: 'wifiInObject' },
                      { id: 17, label: 'Видеонаблюдение', value: 'videoInObject' },
                      { id: 18, label: 'Охрана', value: 'guard' },
                      { id: 19, label: 'Уборка мусора', value: 'cleaning' },
                    ].filter(item => currentSector?.conditions?.includes(item?.value))}
                  />
                )}
                {currentSector?.fishingType && (
                  <FieldGroup
                    radio
                    title="Рыбалка"
                    items={[
                      { id: 1, label: 'Спортивная', value: 'sport' },
                      { id: 2, label: 'Любительская', value: 'love' },
                    ].filter(item => currentSector?.fishingType === item?.value)}
                  />
                )}

                {currentSector?.discipline?.length > 0 && (
                  <FieldGroup
                    title="Дисциплина"
                    items={[
                      { id: 1, label: 'Карпфишинг', value: 'carpfishing' },
                      { id: 2, label: 'Ловля форели', value: 'troutFishing' },
                      { id: 3, label: 'Фидер. Донка ', value: 'fider' },
                      { id: 4, label: 'Матч', value: 'match' },
                      { id: 5, label: 'Поплавок', value: 'float' },
                      { id: 6, label: 'Спиннинг с берега', value: 'spinningShore' },
                      { id: 7, label: 'Спиннинг с лодок', value: 'spinningBoat' },
                      { id: 8, label: 'Троллинг', value: 'trolling' },
                      { id: 9, label: 'Джиг', value: 'jig' },
                      { id: 10, label: 'Квок', value: 'kvock' },
                      { id: 11, label: 'На живца', value: 'forLiveBait' },
                      { id: 12, label: 'Нахлыст', value: 'flyFishing' },
                      { id: 13, label: 'Тенкара', value: 'tenkara' },
                      { id: 14, label: 'Херабуна', value: 'herabuna' },
                      { id: 15, label: 'Танаго', value: 'tanago' },
                      { id: 16, label: 'Подводная охота', value: 'spearfishing' },
                    ].filter(item => currentSector?.discipline?.includes(item?.value))}
                  />
                )}
                {currentSector?.discipline?.length > 0 && (
                  <FieldGroup
                    title="Направление"
                    items={[
                      { id: 1, label: 'Платная', value: 'pay' },
                      { id: 2, label: 'Трофейная (от 20 кг)', value: 'trofei' },
                      { id: 3, label: 'Зимняя со льда', value: 'winter' },
                      { id: 4, label: 'В городе', value: 'city' },
                      { id: 5, label: 'Дикие места', value: 'wildPlace' },
                      { id: 6, label: 'На реках с берега', value: 'river' },
                      { id: 7, label: 'На реках с лодки', value: 'riverBoat' },
                      { id: 8, label: 'На озерах с берега', value: 'lake' },
                      { id: 9, label: 'На озерах с лодки', value: 'lakeBoat' },
                      { id: 10, label: 'Морская с пляжа', value: 'sea' },
                      { id: 11, label: 'Морская в море', value: 'seaSea' },
                      { id: 12, label: 'На затонувших судах', value: 'suda' },
                      { id: 13, label: 'Морская на рифах', value: 'rifs' },
                    ].filter(item => currentSector?.discipline?.includes(item?.value))}
                  />
                )}
                {currentSector?.additionalConditions?.length > 0 && (
                  <FieldGroup
                    title="Доп. условия"
                    items={[
                      { id: 1, label: 'Использовать кораблик', value: 'boat' },
                      { id: 2, label: 'Со своей лодкой', value: 'yourBoat' },
                      { id: 3, label: 'Со своей палаткой', value: 'yourTent' },
                    ].filter(item => currentSector?.additionalConditions?.includes(item?.value))}
                  />
                )}
                {currentSector?.fishType?.length > 0 && (
                  <FieldGroup
                    title="Виды рыб"
                    items={[
                      { id: 1, label: 'Карп', value: 'carp' },
                      { id: 2, label: 'Сазан', value: 'sazan' },
                      { id: 3, label: 'Белый амур', value: 'whiteAmur' },
                      { id: 4, label: 'Черный амур', value: 'blackAmur' },
                      { id: 5, label: 'Сом обыковенный', value: 'commonCatfish' },
                      { id: 6, label: 'Сом канальный', value: 'channelCatfish' },
                      { id: 7, label: 'Толстолобик', value: 'silverCarp' },
                      { id: 8, label: 'Форель радужная', value: 'rainbowTrout' },
                      { id: 9, label: 'Форель золотая', value: 'goldenTrout' },
                      { id: 10, label: 'Щука', value: 'pike' },
                      { id: 11, label: 'Осетр', value: 'sturgeon' },
                      { id: 12, label: 'Белуга', value: 'belugaSturgeon' },
                      { id: 13, label: 'Линь', value: 'tench' },
                      { id: 14, label: 'Сиг', value: 'grayling' },
                      { id: 15, label: 'Судак', value: 'zander' },
                      { id: 16, label: 'Карась', value: 'crucianCarp' },
                      { id: 17, label: 'Окунь', value: 'perch' },
                      { id: 18, label: 'Жерех', value: 'roach' },
                      { id: 19, label: 'Лещ', value: 'bream' },
                      { id: 20, label: 'Хариус европейский', value: 'EuropeanChub' },
                      { id: 21, label: 'Таймень', value: 'taimen' },
                      { id: 22, label: 'Налим', value: 'salmon' },
                      { id: 23, label: 'Язь', value: 'grayling' },
                      { id: 24, label: 'Нельма', value: 'nelma' },
                      { id: 25, label: 'Плотва', value: 'roach' },
                      { id: 26, label: 'Муксун', value: 'muksun' },
                      { id: 27, label: 'Пелядь', value: 'vendace' },
                      { id: 28, label: 'Красноперка', value: 'ruffe' },
                      { id: 29, label: 'Морской карась', value: 'seaBream' },
                      { id: 30, label: 'Каранакс', value: 'crappie' },
                      { id: 31, label: 'Марлин', value: 'marlin' },
                      { id: 32, label: 'Желтохвост', value: 'yellowtail' },
                      { id: 33, label: 'Ваху', value: 'wahoo' },
                      { id: 34, label: 'Корифена (махи-махи)', value: 'dorado' },
                      { id: 35, label: 'Луциан-кубера', value: 'cuberaSnapper' },
                      { id: 36, label: 'Красный луциан', value: 'redSnapper' },
                      { id: 37, label: 'Снук', value: 'snook' },
                      { id: 38, label: 'Пермит', value: 'permit' },
                      { id: 39, label: 'Тунец', value: 'tuna' },
                      { id: 40, label: 'Камбала', value: 'flounder' },
                      { id: 41, label: 'Кобия', value: 'cobia' },
                      { id: 42, label: 'Королевская макрель', value: 'kingMackerel' },
                      { id: 43, label: 'Горбыль', value: 'mullet' },
                      { id: 44, label: 'Амберджек', value: 'amberjack' },
                      { id: 45, label: 'Рыба-петух', value: 'triggerfish' },
                      { id: 46, label: 'Желтопёрый групер', value: 'yellowfinGrouper' },
                      { id: 47, label: 'Парусник', value: 'sailfish' },
                      { id: 48, label: 'Пятнистая форель', value: 'speckledTrout' },
                      { id: 49, label: 'Барракуда', value: 'barracuda' },
                      { id: 50, label: 'Бонито', value: 'bonito' },
                      { id: 51, label: 'Спинорог', value: 'spinnerShark' },
                      { id: 52, label: 'Черноперая акула', value: 'blacktipShark' },
                    ].filter(item => currentSector?.fishType?.includes(item?.value))}
                  />
                )}
              </div>
            </div>
            <div style={{ paddingTop: px(20) }}>
              <p
                className="container text-[#ffffff]"
                style={{
                  marginBottom: px(9),
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                {}
              </p>
              <p className="container text-[#ffffff]">{object?.description}</p>
            </div>
          </div>
        </div>
      </Modal>
      <SortModal
        show={showSortModal}
        onClose={() => setShowSortModal(false)}
        options={sortOptions}
        onChange={option => {
          setSortOption(option);
          setShowSortModal(false);
        }}
      />
    </>
  );
};
export default ObjectOffersModal;
