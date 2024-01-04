import React, { useState } from 'react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import DraggableModal from '../../components/draggable-modal';
import { Button, Checkbox, DropdownList, FooterDropdown, RoundedButton } from '../../components';
import { Icon } from '../../components/Icon';
import { TypesIcon } from '../../types/TypesIcon';
import { px } from '../../constants/Px';
import { appealsPage } from '../../constants/Component';
import PriceMenu from '../../components/price-menu';



export const Test = () => {
  const [show, setShow] = useState(false);
  const [phone, setPhone] = useState('+75297776655');

  const options =[{ id: 1, value: 'option1', label: 'Option 1',  },
    { id: 2, value: 'option2', label: 'Option 2',  },
    { id: 3, value: 'option3', label: 'Option 3', }]

  const labels = [
    {id:1, label:'Имя карты',value:'Classic'},
    {id:2, label:'Статус карты',value:'10%'},
    {id:3, label:'Срок действия',value:'Бессрочно'},
    {id:4, label:'Условия получения',value:'5000.00'},
    {id:5, label:'Где применяется',value:'icon',option:options},
    {id:6, label:'Соглашение',value:'icon',option:options},
    {id:7, label:'Регламент использования',value:'icon',option:options},
  ]
const [isShow,setIsShow] = useState(false)



  const obj = [
    {id:1,title:'1'},
    {id:2,title:'2'},
    {id:3,title:'3'},
  ]

  const optionsData = [
    {id:1,title:'Берег.Ландшафт',iconType:TypesIcon.WATERSIDE,iconWidth:px(31),iconHeight:px(30),viewBox:'0 0 31 30'},
    {id:2,title:'Объект',iconType:TypesIcon.HOUSE,iconWidth:px(27),iconHeight:px(30),viewBox: '0 0 27 30'},
    {id:3,title:'Рыбалка',iconType:TypesIcon.FISH,iconWidth:px(43),iconHeight:px(25),viewBox:'0 0 43 25'}
  ]








  return (
    <div className='global-container'>
      <main>

<button onClick={()=>setIsShow(true)}>fvrggbthn</button>

        <DraggableModal show={isShow} onClose={()=>setIsShow(false)}>
<PriceMenu/>
          </DraggableModal >

{/*        <DraggableModal show={isShow} onClose={()=>setIsShow(false)}>*/}
{/*          <div className=' overflow-y-scroll h-[100%] relative' >*/}

{/*            <div className='absolute top-0  flex flex-column justify-center items-center'>*/}
{/*          <p className='font-light' style={{fontSize:px(20),lineHeight:px(26),paddingTop:px(2),paddingBottom:px(12)}}>Рыбалка</p>*/}
{/*<div style={{paddingRight:px(15),paddingLeft:px(15)}}>*/}
{/*            <DropdownList obj={obj}/>*/}
{/*<div className='border-solid border-[1px] border-[black] rounded-[15%] m-auto' style={{*/}
{/*  width:px(90),*/}
{/*  height:px(90),*/}
{/*  marginTop:px(20),*/}
{/*  marginBottom:px(20),*/}
{/*}}></div>*/}
{/*  <p className='font-light' style={{fontSize:px(32),lineHeight:px(43)}}>Фильтр</p>*/}
{/*  <p className='font-normal' style={{fontSize:px(15),lineHeight:px(20)}}>Создайте Условия и Описание</p>*/}

{/*  <div className='flex flex-column ' style={{marginTop:px(25),gap:px(15),marginBottom:px(37.9)}}>*/}
{/*    <div className='flex flex-row justify-between items-center'><p className='font-normal opacity-50' style={{fontSize:px(20),lineHeight:px(26)}}>Сектор</p>*/}
{/*      <p className='font-normal text-[#0A84FE]' style={{fontSize:px(15),lineHeight:px(20)}}>Сбросить</p></div>*/}
{/*    <div className='flex flex-row items-center'>*/}
{/*      <p className='font-normal ' style={{fontSize:px(20),lineHeight:px(26),marginRight:px(34)}}>Номер</p>*/}
{/*      <p className='font-normal text-[#FF0A0A]' style={{fontSize:px(15),lineHeight:px(20)}}>Задать номер</p></div>*/}
{/*  </div>*/}

{/*<div style={{paddingBottom:px(20)}}>*/}

{/*    {optionsData.map((item)=>(*/}
{/*      <div className='flex flex-row justify-between items-center border-b-[1px] border-solid border-[rgb(0,0,0,0.3)]' style={{*/}
{/*        paddingBottom:item.id===1?px(24.47):(item.id===2?px(22.11):px(25.37)),*/}
{/*        paddingTop:item.id===1?px(0):(item.id===2?px(18):px(20))*/}
{/*      }}>*/}
{/*        <div className='flex flex-row items-center'>*/}
{/*          <div style={{width:px(42.67),marginRight:px(7.33)}}>*/}
{/*            <Icon*/}
{/*              type={item.iconType}*/}
{/*              width={item.iconWidth}*/}
{/*              height={item.iconHeight}*/}
{/*              viewBox={item.viewBox}*/}
{/*            />*/}
{/*          </div>*/}

{/*          <p className='font-normal ' style={{fontSize:px(20),lineHeight:px(26)}}>{item.title}</p>*/}
{/*        </div>*/}

{/*        <p className='font-normal text-[#0A84FE] ' style={{fontSize:px(15),lineHeight:px(20)}}>показать</p>*/}

{/*        </div>*/}
{/*    ))}*/}


{/*</div>*/}

{/*            <p className='font-light' style={{fontSize:px(32),lineHeight:px(43)}}>Создать похожий</p>*/}
{/*            <p className='font-normal' style={{fontSize:px(15),lineHeight:px(20)}}>Выберите из списка уже созданных*/}
{/*              объектов похожий и примените те же*/}
{/*              условия</p>*/}

{/*<div className='flex flex-column' style={{marginTop:px(20),gap:px(20)}}>*/}
{/*  <div className='flex flex-row justify-between items-center' >*/}
{/*    <p className='font-normal opacity-50 ' style={{fontSize:px(20),lineHeight:px(26)}}>Выбрать из списка</p>*/}
{/*    <p className='font-light text-[#0A84FE]' style={{fontSize:px(20),lineHeight:px(26)}}>25Л</p></div>*/}
{/*  <div className='flex flex-row items-center justify-between'>*/}
{/*    <Button  fontSize={20} lineHeight={26} height={60} borderRadius={0} color={'#000'} bgColor={'#fff'}>Очистить</Button>*/}
{/*    <Button style={{width:px(141)}} fontSize={20} lineHeight={26} height={60} borderRadius={0} color={'#fff'}>Применить</Button></div>*/}
{/*</div>*/}

{/*  */}
{/*            <p>Размножить</p>*/}
{/*            <p>Создайте сразу несколько похожих*/}
{/*              объектов для экономии времени если у*/}
{/*              вас таких большинство.  Затем*/}
{/*              выберите  непохожие и внесите*/}
{/*              индивидуальные изменения в фильтре</p>*/}
{/*            <div>*/}
{/*              <p>Указать интервал</p>*/}
{/*              <div>*/}
{/*                <div><p>Начало<br/>От номера</p><p>1</p><hr/></div>*/}
{/*                <div><p>Конец<br/>От номера</p><p>100</p><hr/></div>*/}
{/*              </div>*/}

{/*            </div>*/}

{/*            <div>*/}
{/*<div>*/}
{/*  <Button>Очистить</Button><Button>Применить</Button>*/}
{/*</div>*/}
{/*              <Button>Сохранить</Button>*/}
{/*              <Button>Удалить</Button>*/}
{/*            </div>*/}


{/*            <RoundedButton bgShadow>*/}
{/*              <Icon*/}
{/*              type={TypesIcon.PLUS}*/}
{/*              width={px(19.785)}*/}
{/*              height={px(19.785)}*/}
{/*              viewBox={'0 0 19.785 19.785'}*/}
{/*              fill={'#0A84FE'}*/}
{/*              />*/}
{/*              </RoundedButton>*/}




{/*                </div>*/}
{/*            </div>*/}
{/*          </div>*/}
{/*        </DraggableModal>*/}



      </main>



    </div>
  );
};
