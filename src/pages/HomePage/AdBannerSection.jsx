import { Link } from 'react-router-dom';
const AdBannerSection = () => {
  return (
    <section className="home__ad home__ad--2">
      <div className="container ">
        <Link to="/" target="_blank" className="pointer-events-none">
          <img
            loading="lazy"
            src={'/assets/images/ads/7.webp'}
            className="home__ad-image"
            alt="home-ad-2"
          />
        </Link>
      </div>
    </section>
  );
};

export default AdBannerSection;
