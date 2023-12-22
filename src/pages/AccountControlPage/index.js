import { Main, RoundedButton } from '../../components';
import { px } from '../../constants/Px';
import { Icon } from '../../components/Icon';
import user from '../../assets/images/jonnyDeph.jpg';
import { TypesIcon } from '../../types/TypesIcon';

export const AccountControl = () => {
  return (
    <Main title='Управление кабинетом' light lineHeight={32}>
      <p
        className='font-normal'
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          paddingRight: px(41),
        }}
      >
        Управляйте кабинетом, объектами и услугами вместе с друзьями или сотрудниками...<u>далее</u>
      </p>
      <p
        className='text-[#0a84fe] font-normal'
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          paddingTop: px(13),
          paddingBottom: px(33),
        }}
      >
        Пригласить для общего управления
      </p>
      <div
        className='flex flex-row'
        style={{
          paddingBottom: px(10),
          gap: px(10),
        }}
      >
        <img
          className='rounded-[50%]'
          src={user}
          alt='user'
          style={{
            height: px(60),
            width: px(60),
          }}
        />
        <div>
          <p
            className='font-normal'
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            Григорий Отрепьев
          </p>
          <p
            className='font-normal'
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            ID: 75847575
          </p>
          <p
            className='font-normal'
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
          >
            Управляющий
          </p>
        </div>
      </div>
      <div
        className='flex flex-row '
        style={{
          gap: px(10),
        }}
      >
        <RoundedButton
          bgShadow
          style={{
            height: px(60),
            width: px(60),
          }}
        >
          <Icon
            type={TypesIcon.PEOPLES}
            width={px(39.58)}
            height={px(25.131)}
            viewBox={'0 0 39.58 25.131'}
          />
        </RoundedButton>
        <RoundedButton
          bgShadow
          style={{
            height: px(60),
            width: px(60),
          }}
        >
          <div className=' w-full relative   '>
            <div
              className=' absolute flex justify-center items-center'
              style={{
                top: 0,
                bottom: 0,
                left: px(12),
              }}
            >
              <Icon
                type={TypesIcon.PLUS}
                width={px(19.785)}
                height={px(19.785)}
                viewBox={'0 0 19.785 19.785'}
              />
            </div>
            <div
              className=' absolute flex justify-center items-center '
              style={{
                top: 0,
                bottom: 0,
                right: px(12),
              }}
            >
              <Icon
                type={TypesIcon.PERSON}
                width={px(20.226)}
                height={px(23.012)}
                viewBox={'0 0 20.226 23.012'}
              />
            </div>
          </div>
        </RoundedButton>
      </div>
    </Main>
  );
};
