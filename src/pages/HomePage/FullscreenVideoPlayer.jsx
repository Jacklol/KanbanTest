const FullscreenVideoPlayer = ({ showVideo, setShowVideo, setIsVideoModalOpen, videoRef }) => {
  if (!showVideo) return null;
  return (
    <video
      ref={videoRef}
      onEnded={() => {
        videoRef?.current?.webkitExitFullScreen?.();
        setShowVideo(false);
      }}
      autoPlay
      playsInline
      onLoadedData={e => {
        if (e?.target?.webkitEnterFullScreen) e?.target?.webkitEnterFullScreen();
        if (e?.target?.requestFullscreen) e?.target?.requestFullscreen();
        if (!e.target.playing) e.target.play();
        setIsVideoModalOpen(false);

        const handleFullscreen = () => {
          if (!document.fullscreen && !document.mozFullScreen && !document.webkitIsFullScreen) {
            e.target.pause();
            e.target.currentTime = 0;
            setShowVideo(false);
          }
        };

        e.target?.addEventListener?.('fullscreenchange', handleFullscreen);
        e.target?.addEventListener?.('mozfullscreenchange', handleFullscreen);
        e.target?.addEventListener?.('webkitfullscreenchange', handleFullscreen);
        e.target?.addEventListener?.('webkitendfullscreen', handleFullscreen);
      }}
      controls
    >
      <source src="/home-video.mp4" type="video/mp4" />
    </video>
  );
};

export default FullscreenVideoPlayer;
