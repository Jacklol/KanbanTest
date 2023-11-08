import { px } from '../../constants/Px';
import { Banner } from '../../components/Banner';
import {
  default as sliderImage1,
  default as sliderImage2,
  default as sliderImage3,
  default as sliderImage4,
} from '@assets/images/slider/1.png';
import { Slider } from '../../components';

export const RegistrationCardModal = () => {
  const data = [
    { id: 1, title: 'Рекомендации', info: ['ID: 12643784', 'ID: 12643784'] },
    { id: 2, title: 'Спортивная команда', info: 'Газмяс или ID: 12643784' },
    { id: 3, title: 'Спортивный клуб', info: 'Вперпед или ID: 12643784' },
    { id: 4, title: 'Книжка спортсмена', info: 'Вперпед или ID: 12643784' },
    { id: 5, title: 'Клубная карта', info: '0000000000000000 Classic' },
  ];

  return (
    <div className='global-container '>
      <main>
        <div className='min-h-screen h-auto flex flex-column justify-center items-center'>
          <p
            className='font-light'
            style={{
              paddingTop: px(22),
              paddingBottom: px(12),
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            Регистрационная карта
          </p>
          <div className='w-full'>
            <Slider
              images={[
                { type: 'image', src: sliderImage1 },
                { type: 'image', src: sliderImage2 },
                { type: 'image', src: sliderImage3 },
                { type: 'image', src: sliderImage4 },
              ]}
              sliderInRegistrationCard
            />
          </div>

          <p
            className='font-light'
            style={{
              fontSize: px(32),
              lineHeight: px(43),
            }}
          >
            Лариса Игра
          </p>
          <p
            className='font-normal'
            style={{
              paddingBottom: px(20),
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            ID: 12643784
          </p>

          <div
            style={{
              paddingBottom: px(21),
            }}
          >
            <div
              style={{
                paddingLeft: px(15),
              }}
            >
              <p
                className='font-light'
                style={{
                  paddingBottom: px(25),
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                Гарантии
              </p>

              {data.map((item) => (
                <div
                  className=' flex flex-column'
                  style={{
                    paddingBottom: item.id == [data.length] ? px(20) : px(24),
                  }}
                >
                  <p
                    className='font-normal'
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                  >
                    {item.title}
                  </p>

                  {item.id == 1 ? (
                    item.info.map((element) => (
                      <p
                        className='text-[#0a84fe] font-normal'
                        style={{
                          fontSize: px(15),
                          lineHeight: px(20),
                        }}
                      >
                        {element}
                      </p>
                    ))
                  ) : (
                    <p
                      className='text-[#0a84fe] font-normal'
                      style={{
                        fontSize: px(15),
                        lineHeight: px(20),
                      }}
                    >
                      {item.info}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <Banner />
          </div>
        </div>
      </main>
    </div>
  );
};
