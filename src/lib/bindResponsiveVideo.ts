export function bindResponsiveVideo(
  video: HTMLVideoElement,
  reducedMotion: MediaQueryList,
  signal: AbortSignal,
) {
  const mobileSource = video.querySelector<HTMLSourceElement>('source[media]');
  const desktopSource = video.querySelector<HTMLSourceElement>('source:not([media])');
  if (!mobileSource || !desktopSource) return;

  const media = window.matchMedia(mobileSource.media);
  const desktopPoster = video.poster;
  const mobilePoster = video.dataset.mobilePoster ?? desktopPoster;
  let initialized = false;

  const updateSource = () => {
    const source = media.matches ? mobileSource : desktopSource;
    const shouldPlay = !reducedMotion.matches && (!initialized || !video.paused);

    video.poster = media.matches ? mobilePoster : desktopPoster;
    if (video.src !== source.src) video.src = source.src;
    if (shouldPlay) void video.play().catch(() => {});
    initialized = true;
  };

  media.addEventListener('change', updateSource, { signal });
  reducedMotion.addEventListener(
    'change',
    () => {
      if (reducedMotion.matches) video.pause();
    },
    { signal },
  );
  updateSource();

  return () => {
    video.pause();
    video.poster = desktopPoster;
  };
}
