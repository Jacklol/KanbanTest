import { ImageBlock } from '@/components';
import { px } from '@/constants/Px';

const PrimaryBlockSection = ({ block0, setShowVideo, setVideoLink, setShowFrame }) => {
  if (!block0) return null;
  const handleClick = () => {
    if (block0.link === '[booking]') setShowVideo(true);
    else if (block0.isVideoLink && block0.link) {
      const url = new URL(block0.link);
      const searchParams = url.searchParams.get('v');
      setVideoLink(searchParams);
      setShowFrame(true);
    }
  };

  return (
    <section
      className="container flex flex-wrap"
      style={{ gap: px(8), marginTop: px(20), marginBottom: px(10) }}
    >
      <ImageBlock
        key={block0.id}
        className="cursor-pointer"
        video={block0.isVideoLink}
        onClick={handleClick}
        style={{
          width: block0.width === 'half' ? px(141) : px(290),
          height: px(block0.height),
          borderRadius: block0.border === 'rounded' ? px(20) : px(0),
        }}
        src={`${block0?.image?.data?.attributes?.url}`}
        adLink={block0.isVideoLink || block0.link}
      />
    </section>
  );
};

export default PrimaryBlockSection;
