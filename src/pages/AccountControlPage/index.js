
import { Main } from '../../components';
import { px } from '../../constants/Px';
import { Icon } from '../../components/Icon';




export const AccountControl = () => {

  const icons =[
    {id:1,type:'PERSON',wight:23.32, height: 20.01, viewBox:'0 0 20.226 23.012'},
    {id:2,type:'PLUS',wight:19.78, height: 19.78, viewBox:'0 0 19.785 19.785'},
    {id:3,type:'PEOPLES',wight:39.58, height: 25.13, viewBox:'0 0 39.58 25.131'},

  ]

  return (
    <Main title='Управление кабинетом'>
<p className='font-normal' style={{
  fontSize:px(15),
  lineHeight:px(20)
}}>Управляйте кабинетом, объектами и услугами вместе с друзьями или сотрудниками...<u>далее</u></p>
      <p className='text-[#0a84fe] font-normal' style={{
        fontSize:px(15),
        lineHeight:px(20),
        paddingTop:px(13),
        paddingBottom:px(27)
      }}>Пригласить для общего управления</p>
      <div style={{
        paddingBottom:px(10)
      }}>
        <div><p className='font-normal' style={{
          fontSize:px(20),
          lineHeight:px(26),
        }}>Григорий Отрепьев</p>< p className='font-normal' style={{
          fontSize:px(15),
          lineHeight:px(20),
        }}>ID: 75847575</p><p className='font-normal' style={{
          fontSize:px(15),
          lineHeight:px(20),
        }}>Управляющий</p></div>
      </div>
      <div className='flex flex-row ' style={{
        gap:px(10)
      }}>
        <button >
          <div className='flex flex-row  rounded-[50%] justify-center items-center shadow-md' style={{
            width:px(60),
            height:px(60)
          }}>
            <Icon
              type={icons[2].type}
              width={px(icons[2].width)}
              height={px(icons[2].height)}
              viewBox={icons[2].viewBox}
            />
          </div>

        </button>
        <button >
          <div className='  rounded-[50%] relative  shadow-md ' style={{
            width:px(60),
            height:px(60)
          }}>
            <div className=' absolute flex justify-center items-center' style={{
              top:0,
              bottom:0,
              left:px(12)
            }}>
              <Icon
                type={icons[1].type}
                width={px(icons[1].width)}
                height={px(icons[1].height)}
                viewBox={icons[1].viewBox}
              />
            </div>
            <div className=' absolute flex justify-center items-center ' style={{
              top:0,
              bottom:0,
              right:px(12)
            }}>
              <Icon
                type={icons[0].type}
                width={px(icons[0].width)}
                height={px(icons[0].height)}
                viewBox={icons[0].viewBox}
              />
            </div>
            </div>

        </button>

      </div>
    </Main>
  );
};
