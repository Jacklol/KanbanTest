import { px } from '../../constants/Px';
import { Banner } from '../../components/Banner';
import {
  default as sliderImage1,
  default as sliderImage2,
  default as sliderImage3,
  default as sliderImage4,
  default as sliderImage5
} from '@assets/images/slider/1.png';
import { Slider } from '../../components';
import { useContext } from 'react';
import { StateContext } from '../../components/state-provider';






export const Test = () => {

const data =[
  {id:1,title:'Рекомендации',info:['ID: 12643784 ID: 12643784']},
  {id:2,title:'Спортивная команда',info:'Газмяс или ID: 12643784'},
  {id:3,title:'Спортивный клуб',info:'Вперпед или ID: 12643784'},
  {id:4,title:'Книжка спортсмена',info:'Вперпед или ID: 12643784'},
  {id:5,title:'Клубная карта',info:'0000000000000000 Classic'},
]

  return (
    <div className='global-container '>
      <main>
        <div className='min-h-screen h-auto flex flex-column justify-center items-center'
        >
          <p className='font-light' style={{
            paddingTop:px(22),
            paddingBottom:px(12),
            fontSize:px(20),
            lineHeight:px(26)
          }}>Регистрационная карта</p>
          <div className='w-full' >
            <Slider
              images={[
                { type: 'image', src: sliderImage1 },
                { type: 'image', src: sliderImage2 },
                { type: 'image', src: sliderImage3 },
                { type: 'image', src: sliderImage4 },
                { type: 'youtube', src: sliderImage4 },
                { type: 'image', src: sliderImage5 },
              ]}
              sliderInRegistrationCard
            />
          </div>

          <p className='font-light' style={{
            fontSize:px(32),
            lineHeight:px(43)
          }} >Лариса Игра</p>
          <p style={{
            paddingBottom:px(20),
            fontSize:px(20),
            lineHeight:px(26)
          }}>ID: 12643784</p>

          <div className='self-start' style={{
            paddingLeft:px(15),
            paddingBottom:px(-4)
          }}>
<p className='font-light' style={{
  paddingBottom:px(25),
  fontSize:px(32),
  lineHeight:px(43)
}}>Гарантии</p>
            {data.map((item)=>(
              <div  style={{
                paddingBottom:px(24)
              }}>
                <p style={{

                  fontSize:px(20),
                  lineHeight:px(26)
                }}>{item.title}</p>
                {item.id==1?(item.info.map((element)=>(
                  <p  style={{
                    fontSize:px(15),
                    lineHeight:px(20)
                  }}>{element}</p>
                ))):<p className='text-[#0a84fe] flex flex-column justify-start' style={{
                  fontSize:px(15),
                  lineHeight:px(20)
                }}>{item.info}</p>}




              </div>
            ))}



          </div>
          <Banner />
        </div>
      </main>
    </div>
  );
};
