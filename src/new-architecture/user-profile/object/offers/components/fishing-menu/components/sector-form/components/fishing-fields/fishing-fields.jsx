/* eslint-disable sonarjs/no-identical-functions */
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  ObjectDescriptionTextarea,
  Slider,
  StyledGalleryFilters,
} from '../../../../../../../../../../components';
import { assistantData } from '../../../../../../../../../../constants/Component/date-picker';
import { eventObjectSelector } from '../../../../../../../../../../selectors/get-event';
import { TypesIcon } from '../../../../../../../../../../types/TypesIcon';
import { Button, Modal } from '../../../../../../../../../shared';
import { px } from '../../../../../../../../../utils';
import { useUserProfile } from '../../../../../../../../hooks';
import { Division } from '../division';
import { FieldGroup } from '../field-group';

export const FishingFields = () => {
  const [galleryIndexPhoto, setGalleryIndexPhoto] = useState(0);
  const [galleryIndexMap, setGalleryIndexMap] = useState(0);
  const [addSlide, setAddSlide] = useState(false);
  const [styledComponent, setStyledComponent] = useState('Gallery');
  const [showImageGalleryModal, setShowImageGalleryModal] = useState(false);
  const [showMapGalleryModal, setShowMapGalleryModal] = useState(false);
  const data = useSelector(eventObjectSelector);
  const [addSlidePhoto, setAddSlidePhoto] = useState(false);
  const [addSlideMap, setAddSlideMap] = useState(false);
  const [save, setSave] = useState(false);
  const [tempImgArr, setTempImgArr] = useState([]); // array for addied but not sent images
  const [imgArr, setImgArr] = useState([]); // array for post request
  const [schemaArr, setSchemaArr] = useState([]); // array for post request
  const [tempSchemaArr, setTempSchemaArr] = useState([]); // array for addied but not sent schemas

  const {
    data: { sectorFields },
    setData: setUserProfile,
  } = useUserProfile();

  const setSectorFields = payload =>
    setUserProfile({
      sectorFields: {
        ...sectorFields,
        ...payload,
      },
    });

  const { type, capacityNumber, sleepPlaces, objectDescription, imgUrl, schemaUrl } =
    sectorFields || {};

  useEffect(() => {
    if (imgUrl) setImgArr([...imgArr, imgUrl]);
    const blobToBase64 = blob => {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      return new Promise(resolve => {
        reader.onloadend = () => {
          resolve(reader.result);
        };
      });
    };
    if (imgUrl)
      blobToBase64(imgUrl).then(res => {
        setTempImgArr([...tempImgArr, res]);
      });
  }, [imgUrl]);

  useEffect(() => {
    if (schemaUrl) setSchemaArr([...schemaArr, schemaUrl]);
    const blobToBase64 = blob => {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      return new Promise(resolve => {
        reader.onloadend = () => {
          resolve(reader.result);
        };
      });
    };
    if (schemaUrl)
      blobToBase64(schemaUrl).then(res => {
        setTempSchemaArr([...tempSchemaArr, res]);
      });
  }, [schemaUrl]);

  return (
    <>
      <Division
        title="Берег.Ландшафт"
        type={type}
        icon={{
          iconType: TypesIcon.WATERSIDE,
          iconWidth: px(31),
          iconHeight: px(30),
          viewBox: '0 0 31 30',
        }}
      >
        <FieldGroup
          multiple
          freeZone
          title="Место"
          items={[
            { label: 'FREE ZONE', value: 'free', withNumber: true },
            { label: 'Мостик', value: 'bridge' },
            { label: 'Понтон', value: 'pontoon' },
            { label: 'Английский', value: 'english' },
            { label: 'Дикий берег', value: 'wild' },
          ]}
          onChange={place => setSectorFields({ place })}
        />
        <FieldGroup
          multiple
          title="Ландшафт"
          items={[
            { label: 'Поле, равнина', value: 'field' },
            { label: 'Редкие деревья', value: 'tree' },
            { label: 'Лесопосадка', value: 'trees' },
            { label: 'Лес', value: 'forest' },
            { label: 'Газон', value: 'lawn' },
            { label: 'Возвышенность', value: 'hill' },
            { label: 'Низменность', value: 'lowland' },
          ]}
          onChange={landscape => setSectorFields({ landscape })}
        />
        <FieldGroup
          multiple
          title="Условия на месте"
          items={[
            { id: 1, label: 'Стоянка у места ловли', value: 'parking' },
            { id: 2, label: 'Электричество', value: 'electricity' },
            { id: 3, label: 'Wi-Fi', value: 'wifi' },
            { id: 4, label: 'Видеонаблюдение', value: 'video' },
            { id: 5, label: 'Туалет', value: 'toilet' },
            { id: 6, label: 'Уборка мусора', value: 'cleaning' },
          ]}
          onChange={conditions => setSectorFields({ conditions })}
        />
      </Division>
      <Division
        title="Объект"
        type={type}
        icon={{
          iconType: TypesIcon.HOUSE,
          iconWidth: px(27),
          iconHeight: px(30),
          viewBox: '0 0 27 30',
        }}
      >
        <FieldGroup
          multiple
          title="Объект на берегу"
          items={[
            { id: 1, label: 'Навес, шатер, зонт,...', value: 'tent' },
            { id: 2, label: 'Беседка', value: 'alcove' },
            { id: 3, label: 'Домик', value: 'house' },
            { id: 4, label: 'Эко-Домик', value: 'ecoHouse' },
            { id: 5, label: 'Вагончик', value: 'trailer' },
            { id: 6, label: 'Сафари - тент,лодж,...', value: 'safari' },
          ]}
          onChange={watersideObject => setSectorFields({ watersideObject })}
        />
        <FieldGroup
          title="Тип объекта"
          items={[
            { id: 1, label: 'Открытый', value: 'opened' },
            { id: 2, label: 'Закрытый', value: 'closed' },
            {
              id: 3,
              label: 'Вместимость',
              value: 'capacity',
              noCheckbox: true,
              picker: {
                title: 'Вместимость',
                data: {
                  capacityNumber: assistantData?.assistant.map(mappedItem => mappedItem.toString()),
                },
                value: {
                  capacityNumber,
                },
                onChange: c => setSectorFields({ capacityNumber: c }),
                formatValue: c => c?.capacityNumber,
              },
            },
          ]}
          onChange={capacity => setSectorFields({ capacity })}
        />
        <FieldGroup
          multiple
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
              picker: {
                title: 'Спальное место',
                data: {
                  sleepPlaces: assistantData?.assistant.map(mappedItem => mappedItem.toString()),
                },
                value: {
                  sleepPlaces,
                },
                onChange: c => setSectorFields({ sleepPlaces: c }),
                formatValue: c => c?.sleepPlaces,
              },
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
          ]}
          onChange={facilities => setSectorFields({ facilities })}
        />

        {/* TODO: Completely rewrite code inside fragment */}
        <div className="w-full" style={{ paddingTop: px(20), paddingBottom: px(20) }}>
          <p
            className="font-normal opacity-50"
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              paddingBottom: px(15),
              // color: save && Math.min(...scrollIndex) === 7 && !imgUrl && 'red',
            }}
            // ref={Math.min(...scrollIndex) === 7 && !imgUrl ? scrollRef : null}
          >
            Фото. Видео
          </p>
          <div>
            <Slider
              images={
                tempImgArr?.length === 0
                  ? [{ id: undefined, src: '', type: 'blueBg' }]
                  : tempImgArr?.map(item => ({ id: 1, src: item, type: 'GALLERY' }))
              }
              sliderInRegistrationCard
              index={galleryIndexPhoto}
              setIndex={setGalleryIndexPhoto}
              gallery
              openModal={() => setShowImageGalleryModal(true)}
              setStyledComponent={setStyledComponent}
              setAddSlide={setAddSlide}
            />
          </div>
        </div>
        <div className="w-full" style={{ paddingTop: px(20), paddingBottom: px(20) }}>
          <p
            className="font-normal opacity-50"
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              paddingBottom: px(15),
              // color: save && Math.min(...scrollIndex) === 7 && imgUrl && !schemaUrl && 'red',
            }}
            // ref={Math.min(...scrollIndex) === 7 && imgUrl && !schemaUrl ? scrollRef : null}
          >
            Схема. Размещение на карте
          </p>
          <div>
            <Slider
              images={
                tempSchemaArr?.length === 0
                  ? [{ id: undefined, src: '', type: 'blueBg' }]
                  : tempSchemaArr?.map(item => ({ id: 1, src: item, type: 'MAP' }))
              }
              sliderInRegistrationCard
              index={galleryIndexMap}
              setIndex={setGalleryIndexMap}
              map
              openModal={() => setShowMapGalleryModal(true)}
              setStyledComponent={setStyledComponent}
              setAddSlide={setAddSlide}
            />
            {/* <StyledGalleryFilters
                  index={galleryIndexMap}
                  data={data}
                  setIndex={setGalleryIndexMap}
                  setAddSlide={setAddSlideMap}
                  addSlide={addSlideMap}
                  setUrl={setSchemaUrl}
                  setSave={setSave}
                /> */}
          </div>
        </div>
        <Modal show={showImageGalleryModal} onClose={() => setShowImageGalleryModal(false)}>
          <StyledGalleryFilters
            index={galleryIndexPhoto}
            data={data}
            setIndex={setGalleryIndexPhoto}
            setAddSlide={setAddSlidePhoto}
            addSlide={addSlidePhoto}
            setUrl={i => setSectorFields({ imgUrl: i })}
            setSave={setSave}
            closeModal={() => setShowImageGalleryModal(false)}
          />
        </Modal>

        <Modal show={showMapGalleryModal} onClose={() => setShowMapGalleryModal(false)}>
          <StyledGalleryFilters
            index={galleryIndexMap}
            data={data}
            setIndex={setGalleryIndexMap}
            setAddSlide={setAddSlideMap}
            addSlide={addSlideMap}
            setUrl={s => setSectorFields({ schemaUrl: s })}
            setSave={setSave}
            closeModal={() => setShowMapGalleryModal(false)}
          />
        </Modal>
        <div
          className="w-full"
          style={{ paddingTop: px(20), paddingBottom: px(20) }}
          // ref={Math.min(...scrollIndex) === 7 && imgUrl && schemaUrl ? scrollRef : null}
        >
          <p
            className="font-normal opacity-50"
            style={{
              // color: save && scrollIndex.includes(7) && 'red',
              fontSize: px(20),
              lineHeight: px(26),
              paddingBottom: px(15),
            }}
          >
            Описание объекта
          </p>

          <ObjectDescriptionTextarea
            objectStyles={{
              height: 194,
              placeholder: 'Описание: с заглавной,  ….',
              paddingTop: 4,
              paddingLeft: 18,
              paddingRight: 18,
              bottom: 20,
            }}
            value={objectDescription}
            setValue={(_, test2) => setSectorFields({ objectDescription: test2 })}
          />
          <div className="flex flex-row items-center justify-between">
            <Button
              fontSize={20}
              lineHeight={26}
              height={60}
              borderRadius={0}
              color="#000"
              bgColor="#fff"
              onClick={() => setSectorFields({ objectDescription: '' })}
            >
              Очистить
            </Button>
            <Button
              style={{ width: px(141) }}
              fontSize={20}
              lineHeight={26}
              height={60}
              borderRadius={0}
              color="#fff"
              onClick={
                () => {}
                // setSaveDescription({ ...saveDescription, saveFishingDescription: true })
              }
            >
              Сохранить
            </Button>
          </div>
        </div>
      </Division>
      <Division
        title="Рыбалка"
        type={type}
        icon={{
          iconType: TypesIcon.FISH,
          iconWidth: px(43),
          iconHeight: px(25),
          viewBox: '0 0 43 25',
        }}
      >
        <FieldGroup
          title="Рыбалка"
          items={[
            { id: 1, label: 'Спортивная', value: 'sport' },
            { id: 2, label: 'Любительская', value: 'love' },
          ]}
          radio
          onChange={fishing => setSectorFields({ fishing })}
        />
        <FieldGroup
          title="Дисциплина"
          multiple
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
          ]}
          onChange={discipline => setSectorFields({ discipline })}
        />
        <FieldGroup
          title="Направление"
          multiple
          items={[
            { id: 1, label: 'Платная', value: 'pay' },
            { id: 2, label: 'Трофейная (от 20 кг)', value: 'trofei' },
            { id: 3, label: 'Зимняя со льда', value: 'winter' },
            { id: 6, label: 'В городе', value: 'city' },
            { id: 6, label: 'Дикие места', value: 'wildPlace' },
            { id: 6, label: 'На реках с берега', value: 'river' },
            { id: 6, label: 'На реках с лодки', value: 'riverBoat' },
            { id: 6, label: 'На озерах с берега', value: 'lake' },
            { id: 6, label: 'На озерах с лодки', value: 'lakeBoat' },
            { id: 6, label: 'Морская с пляжа', value: 'sea' },
            { id: 6, label: 'Морская в море', value: 'seaSea' },
            { id: 6, label: 'На затонувших судах', value: 'suda' },
            { id: 6, label: 'Морская на рифах', value: 'rifs' },
          ]}
          onChange={direction => setSectorFields({ direction })}
        />
        <FieldGroup
          title="Доп. условия"
          multiple
          items={[
            { id: 1, label: 'Использовать кораблик', value: 'boat' },
            { id: 2, label: 'Со своей лодкой', value: 'yourBoat' },
            { id: 3, label: 'Со своей палаткой', value: 'yourTent' },
          ]}
          onChange={addConditions => setSectorFields({ addConditions })}
        />
        <FieldGroup
          title="Виды рыб"
          multiple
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
          ]}
          onChange={fish => setSectorFields({ fish })}
        />
      </Division>
    </>
  );
};

export default FishingFields;
