const video = document.querySelector<HTMLVideoElement>('.hero-video');

if (video) {
  const BREAKPOINT = 768;

  function getCorrectSrc(): string {
    const mobileSrc = video!.querySelector<HTMLSourceElement>('source[media]')?.src ?? '';
    const desktopSrc = video!.querySelectorAll<HTMLSourceElement>('source')[1]?.src ?? '';
    return window.innerWidth <= BREAKPOINT ? mobileSrc : desktopSrc;
  }

  let currentSrc = getCorrectSrc();

  window.addEventListener('resize', () => {
    const newSrc = getCorrectSrc();
    if (newSrc !== currentSrc) {
      currentSrc = newSrc;
      video!.src = newSrc;
      video!.play();
    }
  });
}