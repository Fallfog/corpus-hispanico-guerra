(() => {
  const video = document.querySelector('#video video[data-playlist]');
  if (!video) return;

  const start = video.parentElement.querySelector('button');
  const notice = video.closest('figure').querySelector('[role="status"]');
  const playlist = video.dataset.playlist;
  const nativeHls = video.canPlayType('application/vnd.apple.mpegurl');
  const usePlayer = window.Hls && Hls.isSupported();
  let player;

  function showError() {
    start.hidden = false;
    notice.hidden = false;
    video.controls = false;
  }

  video.addEventListener('error', showError);
  start.addEventListener('click', () => {
    start.hidden = true;
    notice.hidden = true;
    video.controls = true;

    if (nativeHls && ('ManagedMediaSource' in window || !usePlayer)) {
      video.src = playlist;
    } else if (usePlayer) {
      if (player) player.destroy();
      player = new Hls();
      player.on(Hls.Events.ERROR, (_, error) => {
        if (error.fatal) showError();
      });
      player.loadSource(playlist);
      player.attachMedia(video);
    } else {
      showError();
      return;
    }
    video.focus({ preventScroll: true });
    video.play().catch(showError);
  });
})();
