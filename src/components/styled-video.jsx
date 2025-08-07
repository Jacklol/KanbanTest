
export const StyledVideo = ({ src, captionSrc, captionLabel }) =>
  src && (
     
    <video preload="yes" controls loop width="100%" height="auto">
      <source src={`${src}#t=0.1`} type="video/mp4" />
      {captionSrc && <track kind="captions" src={captionSrc} label={captionLabel} />}
    </video>
  );

export default StyledVideo;
