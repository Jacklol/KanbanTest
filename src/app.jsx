import React from 'react';
import {
  Button,
  Card,
  Footer,
  Header,
  ImageBlock,
  Input,
  Slider,
} from './components';
import sliderImage1 from './assets/images/slider/1.png';
import boomImage from './assets/images/boom.png';
import cocktailImage from './assets/images/cocktail.png';
import icecreamImage from './assets/images/icecream.png';
import cardImage1 from './assets/images/cards/1.png';
import cardImage2 from './assets/images/cards/2.png';
import cardImage3 from './assets/images/cards/3.png';
import cardImage4 from './assets/images/cards/4.png';
import cardImage5 from './assets/images/cards/5.png';
import cardImage6 from './assets/images/cards/6.png';
import cardImage7 from './assets/images/cards/7.png';
import cardImage8 from './assets/images/cards/8.png';
import ad1Image from './assets/images/ad-1.png';
import ad2Image from './assets/images/ad-2.png';
import ad3Image from './assets/images/ad-3.png';

export const App = () => {
  return (
    <>
      <main>
        <section className="home__ad home__ad--1">
          <div className="container">
            <img src={ad1Image} className="home__ad-image" alt="home-ad-1" />
          </div>
        </section>
        <Header />

        <Slider images={[sliderImage1]} />

        <section>
          <div class="container">
            <h1 className="mt-10">
              Стань членом
              <br />
              клуба
              <br />
              БРОНИРУЙ и
              <br />
              ИГРАЙ
            </h1>
            <h2 className="mt-5">
              Создай профиль члена клуба и
              <br />
              получи доступ к лучшим
              <br />
              услугам, источникам
            </h2>
          </div>
        </section>

        <section>
          <div class="container">
            <ImageBlock className="mb-10 mt-25" src={boomImage} />
            <div className="row mb-10">
              <div className="col">
                <ImageBlock src={icecreamImage} />
              </div>
              <div className="col">
                <ImageBlock video="#" src={cocktailImage} />
              </div>
            </div>
          </div>
        </section>
        <section className="bg-green pt-10 pb-20">
          <div class="container">
            <h1 className="mb-25">Заголовок</h1>
            <div className="row">
              <div className="col w-1/2">
                <Card
                  title="Москоу Кантри Клаб"
                  addressTitle="Московская область"
                  address="Г. о. Красногорск, р. п. Нахабино"
                  image={cardImage1}
                  className="mb-10"
                />
                <Card
                  title="Москоу Кантри Клаб"
                  addressTitle="Московская область"
                  address="Г. о. Красногорск, р. п. Нахабино"
                  image={cardImage2}
                  className="mb-10"
                />
                <Card
                  title="Москоу Кантри Клаб"
                  addressTitle="Московская область"
                  address="Г. о. Красногорск, р. п. Нахабино"
                  image={cardImage3}
                  className="mb-10"
                />
                <Card
                  title="Москоу Кантри Клаб"
                  addressTitle="Московская область"
                  address="Г. о. Красногорск, р. п. Нахабино"
                  image={cardImage4}
                  className="mb-10"
                />
              </div>
              <div className="col w-1/2 pt-20">
                <Card
                  title="Москоу Кантри Клаб"
                  addressTitle="Московская область"
                  address="Г. о. Красногорск, р. п. Нахабино"
                  image={cardImage5}
                  className="mb-10"
                />
                <Card fullSize image={cardImage6} className="mb-10" />
                <Card
                  title="Москоу Кантри Клаб"
                  addressTitle="Московская область"
                  address="Г. о. Красногорск, р. п. Нахабино"
                  image={cardImage7}
                  className="mb-10"
                />
                <Card
                  title="Москоу Кантри Клаб"
                  addressTitle="Московская область"
                  address="Г. о. Красногорск, р. п. Нахабино"
                  image={cardImage8}
                  className="mb-10"
                />
              </div>
            </div>
            <Button className="home__show-all-button mt-20">
              Показать все
            </Button>
          </div>
        </section>
        <section className="home__ad home__ad--2">
          <div className="container">
            <img src={ad2Image} className="home__ad-image" alt="home-ad-2" />
          </div>
        </section>
        <section className="bg-green pt-15 pb-20">
          <div class="container">
            <p className="text-center mb-15">
              <strong>
                Подпишитесь на нашу
                <br />
                рассылку
              </strong>
            </p>
            <p className="text-center">
              Следите за последними новостями о компаниях и продуктах из мира
              гольфа
              <br />и получите скидку 15%
            </p>
            <form>
              <Input className="mt-10 mb-20" placeholder="E-mail" />
              <Button submit className="home__subscribe-button mt-20" mail>
                Подписаться
              </Button>
            </form>
          </div>
        </section>
        <section className="home__ad home__ad--3 ip-0">
          <img src={ad3Image} className="home__ad-image" alt="home-ad-3" />
        </section>
      </main>
      <Footer />
    </>
  );
};

export default App;
