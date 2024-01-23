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
                  items={[{ label: 'Номер', pickerValue: currentSector?.number, noCheckbox: true }]}
                />
                {currentSector?.place && Object?.values(currentSector?.place).includes('true') && (
                  <FieldGroup
                    title="Место"
                    items={[
                      { label: 'FREE ZONE', value: 'free', withNumber: true },
                      { label: 'Мостик', value: 'bridge' },
                      { label: 'Понтон', value: 'pontoon' },
                      { label: 'Английский', value: 'english' },
                      { label: 'Дикий берег', value: 'wild' },
                    ].filter(item => currentSector?.place[item.value] === 'true')}
                  />
                )}
                {currentSector?.landscape?.length > 0 && (
                  <FieldGroup
                    title="Ландшафт"
                    items={[
                      { label: 'Поле, равнина', value: 'field' },
                      { label: 'Редкие деревья', value: 'tree' },
                      { label: 'Лесопосадка', value: 'trees' },
                      { label: 'Лес', value: 'forest' },
                      { label: 'Газон', value: 'lawn' },
                      { label: 'Возвышенность', value: 'hill' },
                      { label: 'Низменность', value: 'lowland' },
                    ].filter(item => currentSector?.landscape?.includes(item?.value))}
                  />
                )}
                {currentSector?.objects?.length > 0 && (
                  <FieldGroup
                    title="Условия на берегу"
                    items={[
                      { label: 'Навес, шатер, зонт,...', value: 'tent' },
                      { label: 'Беседка', value: 'alcove' },
                      { label: 'Домик', value: 'house' },
                      { label: 'Эко-Домик', value: 'ecoHouse' },
                      { label: 'Вагончик', value: 'trailer' },
                      { label: 'Сафари - тент,лодж,...', value: 'safari' },
                    ].filter(item => currentSector?.objects?.includes(item?.value))}
                  />
                )}
                {currentSector?.objectType &&
                  Object?.values(currentSector?.objectType).includes('true') && (
                    <FieldGroup
                      title="Тип объекта"
                      items={[
                        { label: 'Открытый', value: 'opened' },
                        { label: 'Закрытый', value: 'closed' },
                        {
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
                      { label: 'С проживанием', value: 'accommodation' },
                      { label: 'Отдых с детьми', value: 'children' },
                      { label: 'С домашними животными', value: 'pets' },
                      { label: 'Электричество', value: 'electricityInObject' },
                      { label: 'Кондиционер', value: 'conditioner' },
                      { label: 'Отопление', value: 'heating' },
                      {
                        label: 'Спальное место',
                        value: 'bed',
                        pickerValue: '1',
                      },
                      { label: 'Мебель (минимум)', value: 'furniture' },
                      { label: 'Постельное белье', value: 'bedSheets' },
                      { label: 'Телевизор', value: 'tv' },
                      { label: 'Электрическая плита', value: 'plate' },
                      { label: 'Чайник', value: 'kettle' },
                      { label: 'Туалет', value: 'toiletInObject' },
                      { label: 'Водопровод', value: 'water' },
                      { label: 'Душ', value: 'shower' },
                      { label: 'Wi-Fi', value: 'wifiInObject' },
                      { label: 'Видеонаблюдение', value: 'videoInObject' },
                      { label: 'Охрана', value: 'guard' },
                      { label: 'Уборка мусора', value: 'cleaning' },
                    ].filter(item => currentSector?.conditions?.includes(item?.value))}
                  />
                )}
                {currentSector?.fishingType && (
                  <FieldGroup
                    radio
                    title="Рыбалка"
                    items={[
                      { label: 'Спортивная', value: 'sport' },
                      { label: 'Любительская', value: 'love' },
                    ].filter(item => currentSector?.fishingType === item?.value)}
                  />
                )}

                {currentSector?.discipline?.length > 0 && (
                  <FieldGroup
                    title="Дисциплина"
                    items={[
                      { label: 'Карпфишинг', value: 'carpfishing' },
                      { label: 'Ловля форели', value: 'troutFishing' },
                      { label: 'Фидер. Донка ', value: 'fider' },
                      { label: 'Матч', value: 'match' },
                      { label: 'Поплавок', value: 'float' },
                      { label: 'Спиннинг с берега', value: 'spinningShore' },
                      { label: 'Спиннинг с лодок', value: 'spinningBoat' },
                      { label: 'Троллинг', value: 'trolling' },
                      { label: 'Джиг', value: 'jig' },
                      { label: 'Квок', value: 'kvock' },
                      { label: 'На живца', value: 'forLiveBait' },
                      { label: 'Нахлыст', value: 'flyFishing' },
                      { label: 'Тенкара', value: 'tenkara' },
                      { label: 'Херабуна', value: 'herabuna' },
                      { label: 'Танаго', value: 'tanago' },
                      { label: 'Подводная охота', value: 'spearfishing' },
                    ].filter(item => currentSector?.discipline?.includes(item?.value))}
                  />
                )}
                {currentSector?.discipline?.length > 0 && (
                  <FieldGroup
                    title="Направление"
                    items={[
                      { label: 'Платная', value: 'pay' },
                      { label: 'Трофейная (от 20 кг)', value: 'trofei' },
                      { label: 'Зимняя со льда', value: 'winter' },
                      { label: 'В городе', value: 'city' },
                      { label: 'Дикие места', value: 'wildPlace' },
                      { label: 'На реках с берега', value: 'river' },
                      { label: 'На реках с лодки', value: 'riverBoat' },
                      { label: 'На озерах с берега', value: 'lake' },
                      { label: 'На озерах с лодки', value: 'lakeBoat' },
                      { label: 'Морская с пляжа', value: 'sea' },
                      { label: 'Морская в море', value: 'seaSea' },
                      { label: 'На затонувших судах', value: 'suda' },
                      { label: 'Морская на рифах', value: 'rifs' },
                    ].filter(item => currentSector?.discipline?.includes(item?.value))}
                  />
                )}
                {currentSector?.additionalConditions?.length > 0 && (
                  <FieldGroup
                    title="Доп. условия"
                    items={[
                      { label: 'Использовать кораблик', value: 'boat' },
                      { label: 'Со своей лодкой', value: 'yourBoat' },
                      { label: 'Со своей палаткой', value: 'yourTent' },
                    ].filter(item => currentSector?.additionalConditions?.includes(item?.value))}
                  />
                )}
                {currentSector?.fishType?.length > 0 && (
                  <FieldGroup
                    title="Виды рыб"
                    items={[
                      { label: 'Карп', value: 'carp' },
                      { label: 'Сазан', value: 'sazan' },
                      { label: 'Белый амур', value: 'whiteAmur' },
                      { label: 'Черный амур', value: 'blackAmur' },
                      { label: 'Сом обыковенный', value: 'commonCatfish' },
                      { label: 'Сом канальный', value: 'channelCatfish' },
                      { label: 'Толстолобик', value: 'silverCarp' },
                      { label: 'Форель радужная', value: 'rainbowTrout' },
                      { label: 'Форель золотая', value: 'goldenTrout' },
                      { label: 'Щука', value: 'pike' },
                      { label: 'Осетр', value: 'sturgeon' },
                      { label: 'Белуга', value: 'belugaSturgeon' },
                      { label: 'Линь', value: 'tench' },
                      { label: 'Сиг', value: 'grayling' },
                      { label: 'Судак', value: 'zander' },
                      { label: 'Карась', value: 'crucianCarp' },
                      { label: 'Окунь', value: 'perch' },
                      { label: 'Жерех', value: 'roach' },
                      { label: 'Лещ', value: 'bream' },
                      { label: 'Хариус европейский', value: 'EuropeanChub' },
                      { label: 'Таймень', value: 'taimen' },
                      { label: 'Налим', value: 'salmon' },
                      { label: 'Язь', value: 'grayling' },
                      { label: 'Нельма', value: 'nelma' },
                      { label: 'Плотва', value: 'roach' },
                      { label: 'Муксун', value: 'muksun' },
                      { label: 'Пелядь', value: 'vendace' },
                      { label: 'Красноперка', value: 'ruffe' },
                      { label: 'Морской карась', value: 'seaBream' },
                      { label: 'Каранакс', value: 'crappie' },
                      { label: 'Марлин', value: 'marlin' },
                      { label: 'Желтохвост', value: 'yellowtail' },
                      { label: 'Ваху', value: 'wahoo' },
                      { label: 'Корифена (махи-махи)', value: 'dorado' },
                      { label: 'Луциан-кубера', value: 'cuberaSnapper' },
                      { label: 'Красный луциан', value: 'redSnapper' },
                      { label: 'Снук', value: 'snook' },
                      { label: 'Пермит', value: 'permit' },
                      { label: 'Тунец', value: 'tuna' },
                      { label: 'Камбала', value: 'flounder' },
                      { label: 'Кобия', value: 'cobia' },
                      { label: 'Королевская макрель', value: 'kingMackerel' },
                      { label: 'Горбыль', value: 'mullet' },
                      { label: 'Амберджек', value: 'amberjack' },
                      { label: 'Рыба-петух', value: 'triggerfish' },
                      { label: 'Желтопёрый групер', value: 'yellowfinGrouper' },
                      { label: 'Парусник', value: 'sailfish' },
                      { label: 'Пятнистая форель', value: 'speckledTrout' },
                      { label: 'Барракуда', value: 'barracuda' },
                      { label: 'Бонито', value: 'bonito' },
                      { label: 'Спинорог', value: 'spinnerShark' },
                      { label: 'Черноперая акула', value: 'blacktipShark' },
                    ].filter(item => currentSector?.fishType?.includes(item?.value))}
                  />
                )}
                <FieldGroup
                  title="Виды рыб"
                  items={[
                    { label: 'Карп', value: 'carp' },
                    { label: 'Сазан', value: 'sazan' },
                    { label: 'Белый амур', value: 'whiteAmur' },
                    { label: 'Черный амур', value: 'blackAmur' },
                    { label: 'Сом обыковенный', value: 'commonCatfish' },
                    { label: 'Сом канальный', value: 'channelCatfish' },
                    { label: 'Толстолобик', value: 'silverCarp' },
                    { label: 'Форель радужная', value: 'rainbowTrout' },
                    { label: 'Форель золотая', value: 'goldenTrout' },
                    { label: 'Щука', value: 'pike' },
                    { label: 'Осетр', value: 'sturgeon' },
                    { label: 'Белуга', value: 'belugaSturgeon' },
                    { label: 'Линь', value: 'tench' },
                    { label: 'Сиг', value: 'grayling' },
                    { label: 'Судак', value: 'zander' },
                    { label: 'Карась', value: 'crucianCarp' },
                    { label: 'Окунь', value: 'perch' },
                    { label: 'Жерех', value: 'roach' },
                    { label: 'Лещ', value: 'bream' },
                    { label: 'Хариус европейский', value: 'EuropeanChub' },
                    { label: 'Таймень', value: 'taimen' },
                    { label: 'Налим', value: 'salmon' },
                    { label: 'Язь', value: 'grayling' },
                    { label: 'Нельма', value: 'nelma' },
                    { label: 'Плотва', value: 'roach' },
                    { label: 'Муксун', value: 'muksun' },
                    { label: 'Пелядь', value: 'vendace' },
                    { label: 'Красноперка', value: 'ruffe' },
                    { label: 'Морской карась', value: 'seaBream' },
                    { label: 'Каранакс', value: 'crappie' },
                    { label: 'Марлин', value: 'marlin' },
                    { label: 'Желтохвост', value: 'yellowtail' },
                    { label: 'Ваху', value: 'wahoo' },
                    { label: 'Корифена (махи-махи)', value: 'dorado' },
                    { label: 'Луциан-кубера', value: 'cuberaSnapper' },
                    { label: 'Красный луциан', value: 'redSnapper' },
                    { label: 'Снук', value: 'snook' },
                    { label: 'Пермит', value: 'permit' },
                    { label: 'Тунец', value: 'tuna' },
                    { label: 'Камбала', value: 'flounder' },
                    { label: 'Кобия', value: 'cobia' },
                    { label: 'Королевская макрель', value: 'kingMackerel' },
                    { label: 'Горбыль', value: 'mullet' },
                    { label: 'Амберджек', value: 'amberjack' },
                    { label: 'Рыба-петух', value: 'triggerfish' },
                    { label: 'Желтопёрый групер', value: 'yellowfinGrouper' },
                    { label: 'Парусник', value: 'sailfish' },
                    { label: 'Пятнистая форель', value: 'speckledTrout' },
                    { label: 'Барракуда', value: 'barracuda' },
                    { label: 'Бонито', value: 'bonito' },
                    { label: 'Спинорог', value: 'spinnerShark' },
                    { label: 'Черноперая акула', value: 'blacktipShark' },
                  ].filter(item => currentSector?.fishType?.includes(item?.value))}
                />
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
