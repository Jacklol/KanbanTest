import React, { useState } from 'react';

import { menuObjectFiltersData } from '../constants/Component';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import Button from './button';
import CreateSimilarFilters from './create-similar-filters';
import FiltersFilter from './filters-filter';
import { Icon } from './Icon';
import PropageteFilter from './propagete-filter';

export const Filter = ({ setShowFilters }) => {


  const getDefaultState = () => ({
    place: [],
    landscape: [],
    conditions: [],
    objectOnPlace: [],
    ObjectType: [],
    ObjectConvinience: [],
    discipline: [],
    direction: [],
    addConditions: [],
    fishTypes: [],

  });
  const [filterTotalOptions, setFilterTotalOptions] = useState(getDefaultState);




  const arr = [
    {
      id: 1,
      title: 'Место',
      type: 'checkbox',
      options: [
        { id: 1, label: 'FREE ZONE', value: 'free', withNumber:true },
        { id: 2, label: 'Мостик', value: 'bridge' },
        { id: 3, label: 'Понтон', value: 'pontoon' },
        { id: 4, label: 'Английский', value: 'english' },
        { id: 5, label: 'Дикий берег', value: 'wild' },
      ],
      value: 'place',
    },
    {
      id: 2,
      title: 'Ландшафт',
      type: 'checkbox',
      options: [
        { id: 1, label: 'Поле, равнина', value: 'field' },
        { id: 2, label: 'Редкие деревья', value: 'tree' },
        { id: 3, label: 'Лесопосадка', value: 'trees' },
        { id: 4, label: 'Лес', value: 'forest' },
        { id: 5, label: 'Газон', value: 'lawn' },
        { id: 6, label: 'Возвышенность', value: 'hill' },
        { id: 7, label: 'Низменность', value: 'lowland' },
      ],
      value: 'landscape',
    },
    {
      id: 3,
      title: 'Условия на месте',
      type: 'checkbox',
      options: [
        { id: 1, label: 'Стоянка у места ловли', value: 'parking' },
        { id: 2, label: 'Электричество', value: 'electricity' },
        { id: 3, label: 'Wi-Fi', value: 'wifi' },
        { id: 4, label: 'Видеонаблюдение', value: 'video' },
        { id: 5, label: 'Туалет', value: 'toilet' },
        { id: 6, label: 'Уборка мусора', value: 'cleaning' },
      ],
      value: 'conditions',
    },
  ];

  const arrObj = [
    {
      id: 1,
      title: 'Объект на месте',
      type: 'checkbox',
      options: [
        { id: 1, label: 'Навес, шатер, зонт,...', value: 'tent' },
        { id: 2, label: 'Беседка', value: 'alcove' },
        { id: 3, label: 'Домик', value: 'house' },
        { id: 4, label: 'Эко-Домик', value: 'ecoHouse' },
        { id: 5, label: 'Вагончик', value: 'trailer' },
        { id: 6, label: 'Сафари - тент,лодж,...', value: 'safari' },
      ],
      value: 'objectOnPlace',
    },
    {
      id: 2,
      title: 'Тип объекта',
      type: 'checkbox',
      options: [
        { id: 1, label: 'Открытый', value: 'opened' },
        { id: 2, label: 'Закрытый', value: 'closed' },
        { id: 3, label: 'Вместимость', value: 'capacity' },
      ],
      value: 'ObjectType',
    },
    {
      id: 3,
      title: 'Удобства в объекте',
      type: 'checkbox',
      options: [
        { id: 1, label: 'С проживанием', value: 'accommodation' },
        { id: 2, label: 'Отдых с детьми', value: 'children' },
        { id: 3, label: 'С домашними животными', value: 'pets' },
        { id: 4, label: 'Электричество', value: 'electricity' },
        { id: 5, label: 'Кондиционер', value: 'conditioner' },
        { id: 6, label: 'Отопление', value: 'heating' },
        { id: 7, label: 'Спальное место', value: 'bed' },
        { id: 8, label: 'Мебель (минимум)', value: 'furniture' },
        { id: 9, label: 'Постельное белье', value: 'bedSheets' },
        { id: 10, label: 'Телевизор', value: 'tv' },
        { id: 11, label: 'Электрическая плита', value: 'plate' },
        { id: 12, label: 'Чайник', value: 'kettle' },
        { id: 13, label: 'Туалет', value: 'toilet' },
        { id: 14, label: 'Водопровод', value: 'water' },
        { id: 15, label: 'Душ', value: 'shower' },
        { id: 16, label: 'Wi-Fi', value: 'wifi' },
        { id: 17, label: 'Видеонаблюдение', value: 'video' },
        { id: 18, label: 'Охрана', value: 'guard' },
        { id: 19, label: 'Уборка мусора', value: 'cleaning' },
      ],
      value: 'ObjectConvenience',
    },
  ];

  const arrFishing = [
    {
      id: 1,
      title: 'Дисциплина',
      type: 'checkbox',
      options: [
        { id: 1, label: 'Карпфишинг', value: 'tent' },
        { id: 2, label: 'Ловля форели', value: 'alcove' },
        { id: 3, label: 'Фидер. Донка ', value: 'house' },
        { id: 4, label: 'Матч', value: 'ecoHouse' },
        { id: 5, label: 'Поплавок', value: 'trailer' },
        { id: 6, label: 'Сафари - тент,лодж,...', value: 'safari' },
      ],
      value: 'objectOnPlace',
    },
    {
      id: 2,
      title: 'Тип объекта',
      type: 'checkbox',
      options: [
        { id: 1, label: 'Открытый', value: 'opened' },
        { id: 2, label: 'Закрытый', value: 'closed' },
        { id: 3, label: 'Вместимость', value: 'capacity' },
      ],
      value: 'ObjectType',
    },
    {
      id: 3,
      title: 'Удобства в объекте',
      type: 'checkbox',
      options: [
        { id: 1, label: 'С проживанием', value: 'accommodation' },
        { id: 2, label: 'Отдых с детьми', value: 'children' },
        { id: 3, label: 'С домашними животными', value: 'pets' },
        { id: 4, label: 'Электричество', value: 'electricity' },
        { id: 5, label: 'Кондиционер', value: 'conditioner' },
        { id: 6, label: 'Отопление', value: 'heating' },
        { id: 7, label: 'Спальное место', value: 'bed' },
        { id: 8, label: 'Мебель (минимум)', value: 'furniture' },
        { id: 9, label: 'Постельное белье', value: 'bedSheets' },
        { id: 10, label: 'Телевизор', value: 'tv' },
        { id: 11, label: 'Электрическая плита', value: 'plate' },
        { id: 12, label: 'Чайник', value: 'kettle' },
        { id: 13, label: 'Туалет', value: 'toilet' },
        { id: 14, label: 'Водопровод', value: 'water' },
        { id: 15, label: 'Душ', value: 'shower' },
        { id: 16, label: 'Wi-Fi', value: 'wifi' },
        { id: 17, label: 'Видеонаблюдение', value: 'video' },
        { id: 18, label: 'Охрана', value: 'guard' },
        { id: 19, label: 'Уборка мусора', value: 'cleaning' },
      ],
      value: 'ObjectConvenience',
    },
  ];

  return(
  <>
    <div
      className="m-auto rounded-[15%] border-[1px] border-solid border-[black]"
      style={{
        width: px(90),
        height: px(90),
        marginTop: px(20),
        marginBottom: px(20),
      }}
    />
    <p className="font-light" style={{ fontSize: px(32), lineHeight: px(43) }}>
      Фильтр
    </p>
    <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
      Создайте Условия и Описание
    </p>

    <div
      className="flex-column flex "
      style={{ marginTop: px(25), gap: px(15), marginBottom: px(37.9) }}
    >
      <div className="flex flex-row items-center justify-between">
        <p className="font-normal opacity-50" style={{ fontSize: px(20), lineHeight: px(26) }}>
          Сектор
        </p>
        <p className="font-normal text-[#0A84FE]" style={{ fontSize: px(15), lineHeight: px(20) }}>
          Сбросить
        </p>
      </div>
      <div className="flex flex-row items-center">
        <p
          className="font-normal "
          style={{ fontSize: px(20), lineHeight: px(26), marginRight: px(34) }}
        >
          Номер
        </p>
        <p className="font-normal text-[#FF0A0A]" style={{ fontSize: px(15), lineHeight: px(20) }}>
          Задать номер
        </p>
      </div>
    </div>

    <div style={{ paddingBottom: px(20) }}>
      {menuObjectFiltersData.map(item => (
        <FiltersFilter item={item} arr={item.id===1?arr:arrObj} filterTotalOptions={filterTotalOptions} setFilterTotalOptions={setFilterTotalOptions}/>
      ))}
    </div>

    <CreateSimilarFilters />
    <PropageteFilter />

    <div style={{ marginTop: px(20), marginBottom: px(20) }}>
      <div style={{ marginBottom: px(20) }} className="flex flex-row items-center justify-between">
        <Button
          fontSize={20}
          lineHeight={26}
          height={60}
          borderRadius={0}
          color="#000"
          bgColor="#fff"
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
        >
          Применить
        </Button>
      </div>
      <Button
        style={{ width: '100%' }}
        fontSize={20}
        lineHeight={26}
        height={60}
        borderRadius={0}
        onClick={() => setShowFilters(false)}
      >
        Сохранить
      </Button>
      <p
        className="w-full text-center font-normal text-[#FA0303]"
        style={{ fontSize: px(15), lineHeight: px(20), marginTop: px(20) }}
        onClick={() => setShowFilters(false)}
      >
        Удалить
      </p>
    </div>
  </>
);}

export default Filter;
