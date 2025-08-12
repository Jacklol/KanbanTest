import { Slider } from '@/components';
import { px } from '@/constants/Px';

const SliderSection = ({ images, loop, title, subtitle, setShowSearch }) => {
  return (
    <>
      <div className="cursor-pointer">
        <Slider images={images} setShowSearch={setShowSearch} loop={loop} />
      </div>
      <section>
        <div className="container">
          <h1 style={{ marginTop: px(20) }} className="home_page_main-title">
            {title}
          </h1>
          <h2
            style={{ marginTop: px(5), marginLeft: 'auto', marginRight: 'auto', width: px(239) }}
            className="home_page_main-title"
          >
            {subtitle}
          </h2>
        </div>
      </section>
    </>
  );
};

export default SliderSection;
