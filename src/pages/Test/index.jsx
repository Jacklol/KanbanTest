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

  const optionsData2 = [
    {id:1,title:'Рыбалка',subTitle:['МОСТИК','НАВЕС','ДОМИК','FREE ZONE','...'],iconType:TypesIcon.BIGFISH,iconWidth:px(51),iconHeight:px(23),viewBox:'0 0 51 23'},
    {id:2,title:'Отдых',subTitle:['ОТЕЛЬ','КОТТЕДЖ','БЕСЕДКА','БАНЯ,САУНА','...'],iconType:TypesIcon.HOTELKEY,iconWidth:px(18),iconHeight:px(43),viewBox: '0 0 18 43'},
    {id:3,title:'Услуги',subTitle:['ЛОДКА','СНАСТИ','ПРИКОРМКА','ОБОРУДОВАНИЕ','...'],iconType:TypesIcon.BOAT,iconWidth:px(53),iconHeight:px(43),viewBox:'0 0 53 43'}
  ]

  const [isChecked,setIsChecked] = useState({1:false,2:false,3:false,})
  const [isCheckedPrice,setIsCheckedPrice] = useState({0:false,1:false,2:false,})

  const checkPrice = (index) => {
    const updatedState = {};

    for (let key in isCheckedPrice) {
      updatedState[key] = key == index ? true : false;
    }

    setIsCheckedPrice(updatedState);
  };

  console.log(isCheckedPrice);


  const check = (id) => {
    const updatedState = {};

    for (let key in isChecked) {
      updatedState[key] = key == id ? true : false;
    }

    setIsChecked(updatedState);
  };


  return (
    <div className='global-container'>
      <main>

<button onClick={()=>setIsShow(true)}>fvrggbthn</button>

        <DraggableModal show={isShow} onClose={()=>setIsShow(false)}>
          <div className=' overflow-y-scroll h-[100%] relative flex flex-row justify-center' >

                        <div className='absolute top-0  flex flex-column justify-center items-center'>
                      <p className='font-light ' style={{fontSize:px(20),lineHeight:px(26),paddingTop:px(2),paddingBottom:px(22)}}>Цена. Скидка. Акции</p>
            <div style={{paddingRight:px(15),paddingLeft:px(15)}}>

              <div className='flex flex-row ' style={{gap:px(10),marginBottom:px(20)}}>
                {optionsData2.map((item)=>(
                  <div className='bg-[#082341] relative' style={{height:px(222),width:px(90),borderRadius:px(15)}}>
                    <div className='w-full flex justify-center items-center absolute' style={{
                      top:px(20)
                    }}><Icon
                      type={item.iconType}
                      width={item.iconWidth}
                      height={item.iconHeight}
                      viewBox={item.viewBox}
                    /></div>

                  <div className='w-full flex flex-column justify-center items-center absolute ' style={{
                    top:px(76)
                  }}>{item.subTitle.map((elem)=>(
                    <p className='font-light text-white' style={{fontSize:px(10),lineHeight:px(13)}}>{elem}</p>
                  ))}</div>

                  <p className='w-full text-center absolute text-white font-normal' style={{
                    top:px(151),
                    fontSize:px(15),lineHeight:px(20)
                  }}>{item.title}</p>

                    <div className='w-full flex flex-row justify-center items-center absolute ' style={{
                      top:px(181),
                    }}><Checkbox margin onChange={()=>check(item?.id)} checked={isChecked[item?.id]}/></div>

                </div>))}

              </div>
              <div style={{gap:px(10)}} className='flex flex-row'>
                {['Цена','Скидка','Акция'].map((e,index)=>(
                  <div onClick={()=>checkPrice(index)} className={` ${isCheckedPrice[index]? 'bg-[#212B35] text-[#0A84FE]':'text-[rgb(0,0,0,0.5)]'} border-solid border-[1px] border-[black] m-auto flex flex-column justify-center items-center`} style={{
                    width:px(90),
                   height:px(90),
                    borderRadius:px(17),
                    paddingTop:px(15),
                    paddingBottom:px(15),
                    gap:px(9.16)
                    }}
                  >
                    <div className='w-full flex justify-center items-center'><Icon
                      type={TypesIcon.PRICE} width={px(24)} height={px(27)}viewBox={'0 0 24 27'}
                    /> </div>

                    <p className='font-normal' style={{fontSize:px(20),lineHeight:px(26)}}>{e}</p>

                  </div>
                ))}
              </div>


              </div>
                        </div>
                        </div>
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
