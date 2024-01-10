import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import React, { useState,useEffect } from 'react';

import DraggableModal from '../../components/draggable-modal';
import { Icon } from '../../components/Icon';
import PriceMenu from '../../components/price-menu';
import { appealsPage } from '../../constants/Component';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';
import FishingMenu from '../../components/fishing-menu';
import { log } from '@craco/craco/dist/lib/logger';
import { location } from './../../reducers/location/index';

export const Test = () => {
  const [dataPickerId, setDataPickerId] = useState(0);
  const [show,setShow ] = useState(false);
  const [date, setDate] = useState({
    free: {
      free: '1',
    },
    noLimit: {
      interest: '1',
    },
    limit: {
      interest: '1',
    },

    assistant: {
      assistant: '1',
    },
  });
  const onchangeValue = value => {
    console.log(value, 'value');
    if (dataPickerId === 0) {
      setDate({
        ...date,
        free: value,
      });
    } else if (dataPickerId === 1) {
      setDate({
        ...date,
        noLimit: value,
      });
    } else if (dataPickerId === 2) {
      setDate({
        ...date,
        limit: value,
      });
    } else {
      setDate({
        ...date,
        assistant: value,
      });
    }
  };

  const test = [
    {
      singleItem: true,
      title: 'Поймал - отпусти',
      data: ['1', '2'],
      setPickerValue: onchangeValue,
      pickerValue: date?.free,
    },
    {
      singleItem: true,
      title: 'Без нормы вылова',
      data: ['1', '2'],
      setPickerValue: onchangeValue,
      pickerValue: date?.noLimit,
    },
    {
      singleItem: true,
      title: 'С нормой вылова',
      data: ['1', '2'],
      setPickerValue: onchangeValue,
      pickerValue: date?.limit,
    },
    {
      singleItem: true,
      title: 'Помощник (1 чел.)',
      data: ['1', '2'],
      setPickerValue: onchangeValue,
      pickerValue: date?.assistant,
    },
  ];

  const [selectedOptionsObjectFilters, setSelectedOptionsObjectFilters] = useState({1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
    7: [''],
    8: [],
    9: [],
    10:[],
    11:[],
    12:[],
  });

  const [selectedObjectFiltersRest, setSelectedObjectFiltersRest] = useState({
    1: [],
    2: [''],
    3: [],
    4: [],
    5: [],
    6: [],
    7: [],
    8: [],
    9: [],
    10: [],
    11: [''],
  });

  const [selectedObjectFiltersService, setSelectedObjectFiltersService] = useState({
    1: [],
    2:[''],
    3:['']
  });

  

  const [modalType,setModalType] = useState(1)

  const [postData,setPostData] = useState({number:'',
  name:'',
  description:'',
  place:{
  freeZone: selectedOptionsObjectFilters[1].includes('free') || false,
  brige:selectedOptionsObjectFilters[1].includes('bridge'),
  pontoon:selectedOptionsObjectFilters[1].includes('pontoon'),
  english:selectedOptionsObjectFilters[1].includes('english'),
  wild:selectedOptionsObjectFilters[1].includes('wild') || false},
  landscape:[],
  conditions:[],
  objects:[],
  objectType:{},
  conveniences:[],
  fishingType:'',
  discipline:[],
  direction:[],
  additionalConditions:[],
  fishType:[],
  aquazone:[],
  forRest:[],
  services:[],
  locationId:'',})

 console.log(postData,'ppppp')
  

  useEffect(() => {
    const data = modalType===1?selectedOptionsObjectFilters:(modalType===2?selectedObjectFiltersRest:selectedObjectFiltersService)
const locationRest = [].concat(selectedObjectFiltersRest[4],selectedObjectFiltersRest[7])
    setPostData(
      {
        number:'',
  name:data[2],
  description:modalType===1?data[7]:(modalType===2?data[11]:data[3]),
  place:{
  freeZone: data[1].includes('free') ,
  brige:data[1].includes('bridge'),
  pontoon:data[1].includes('pontoon'),
  english:data[1].includes('english'),
  wild:data[1].includes('wild')},
  landscape:modalType===1?data[2]:(modalType===2?locationRest:[]),
  conditions:modalType!==3?data[3]:[],
  objects: modalType===1?data[4] :(modalType===2? data[1] : []),

  objectType:{opened: modalType===1?data[5].includes('opened') : modalType===2? data[5]?.includes('openedObject'):false,
  closed:modalType===1?data[5].includes('closed') : modalType===2?data[5]?.includes('closedObject'):false,

  spaType:modalType===2 && data[8][0]},
  conveniences:data[6] || [],

  fishingType:modalType===1?data[8]:'',
  discipline:modalType===1?data[9] :[],
  direction:modalType===1?data[10] : [],
  additionalConditions:modalType===1? data[11] :[],
  fishType:modalType===1?data[12] :[],
  aquazone:data[9] || [],
  forRest:data[10] || [],
  services:modalType===3?data[1]:[],
  locationId:'',
      }
    )



  }, [selectedOptionsObjectFilters,selectedObjectFiltersService,selectedObjectFiltersRest]);

  







  const modal = (type)=>{
    setShow(true)
    setModalType(type)
  }
  return (
    <div className="global-container">
      <main>
      <div className='flex flex-column '>
      <button onClick={()=>modal(1)}>рыбалка</button>
        <button onClick={()=>modal(2)}>отдых</button>
        <button onClick={()=>modal(3)}>услуги</button>
      </div>
        
        <DraggableModal show={show} onClose={() => setShow(false)}>
         <FishingMenu selectedObjectFiltersService={selectedObjectFiltersService} setSelectedObjectFiltersService={setSelectedObjectFiltersService} selectedObjectFiltersRest={selectedObjectFiltersRest} setSelectedObjectFiltersRest={setSelectedObjectFiltersRest} selectedOptionsObjectFilters={selectedOptionsObjectFilters} setSelectedOptionsObjectFilters={setSelectedOptionsObjectFilters} modalType={modalType} 
         objectDropdownList={objectDropdownList}/>
        </DraggableModal>
      </main>
    </div>
  );
};
