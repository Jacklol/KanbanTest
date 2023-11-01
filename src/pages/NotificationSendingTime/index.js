import { Main } from '../../components';
import { px } from '../../constants/Px';
import Switch from '../../components/switch';
import { Link } from 'react-router-dom';

export const NotificationSendingTime = () => {


  const dataDays = [
    {id:1,day:'Ежедневно'},
    {id:2,day:'Будние'},
    {id:3,day:'Выходные'},
  ]

  const dataTime=[
    {id:1,title:'Начало',time:'09:00',},
    {id:2,title:'Окончание',time:'23:00',}
  ]
  return (
    <Main title='Время рассылки' >
      <div className='flex flex-column ' style={{
        paddingTop:px(33)
      }}>

        {dataDays.map((item)=>{
          return (<div className='flex flex-row justify-between items-center' style={{
            paddingBottom:item.id==3?px(22):px(39)
          }}><p style={{
            fontSize:px(20),
            lineHeight:px(26)
          }}>{item.day}</p><div style={{
            width:px(51),
            height:px(31)
          }}><Switch/></div></div>)
        })}
        <div className='flex flex-row justify-between items-center'>
          {dataTime.map((item)=>{
            return(
              <div className='flex flex-column'>
                <p className='opacity-50' style={{
                  fontSize:px(15),
                  lineHeight:px(20),
                  paddingBottom:px(13)
                }}>{item.title}</p>
                <p style={{
                  fontSize:px(20),
                  lineHeight:px(26),
                  paddingBottom:px(5)
                }}>{item.time}</p>
                <hr style={{
                  width:px(125)
                }}/>
              </div>)
          })}
        </div>
      </div>
    </Main>
  );
};
