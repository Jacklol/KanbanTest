import { ImageBlock } from '@/components';
import { px } from '@/constants/Px';

const BlocksGridSection = ({ blocks, setShowVideo, setVideoLink, setShowFrame }) => {
  if (!blocks?.length) return null;
  return (
    <section
      className="container flex flex-wrap"
      style={{ gap: px(8), marginTop: px(20), marginBottom: px(10) }}
    >
      {blocks
        ?.sort((a, b) => a.priority - b.priority)
        ?.slice(1, blocks.length)
        ?.map(item => {
          const handleClick = () => {
            if (item.link === '[booking]') setShowVideo(true);
            else if (item.isVideoLink && item.link) {
              const url = new URL(item.link);
              const searchParams = url.searchParams.get('v');
              setVideoLink(searchParams);
              setShowFrame(true);
            }
          };
          return (
            <ImageBlock
              key={item.id}
              className="cursor-pointer"
              video={item.isVideoLink}
              onClick={handleClick}
              style={{
                width: item.width === 'half' ? px(141) : px(290),
                height: px(item.height),
                borderRadius: item.border === 'rounded' ? px(20) : px(0),
              }}
              src={`${item?.image?.data?.attributes?.url}`}
              adLink={item.isVideoLink || item.link}
            />
          );
        })}
    </section>
  );
};

export default BlocksGridSection;
