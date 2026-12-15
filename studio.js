(() => {
  "use strict";
  const audio = document.getElementById("studioAudio");
  const tracks = [...document.querySelectorAll(".studio-track")];
  const cover = document.getElementById("studioCover");
  const title = document.getElementById("studioTitle");
  const meta = document.getElementById("studioMeta");
  const play = document.getElementById("studioPlay");
  const seek = document.getElementById("studioSeek");
  const current = document.getElementById("studioCurrent");
  const duration = document.getElementById("studioDuration");
  const status = document.getElementById("studioStatus");
  let active = 0;

  const time = value => {
    if (!Number.isFinite(value)) return "0:00";
    const mins = Math.floor(value / 60);
    const secs = Math.floor(value % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  function selectTrack(index, autoplay = false) {
    if (!tracks.length) return;
    active = (index + tracks.length) % tracks.length;
    const track = tracks[active];
    tracks.forEach((item, i) => {
      item.classList.toggle("is-active", i === active);
      item.setAttribute("aria-pressed", i === active ? "true" : "false");
    });
    audio.pause();
    audio.src = track.dataset.src;
    audio.load();
    cover.src = track.dataset.cover || "";
    title.textContent = track.dataset.title || "Untitled track";
    meta.textContent = track.dataset.meta || "K VIBZ";
    play.textContent = "▶";
    play.setAttribute("aria-label", "Play");
    seek.value = 0;
    current.textContent = "0:00";
    duration.textContent = "0:00";
    status.textContent = "Ready to play.";
    if (autoplay) startPlayback();
  }

  async function startPlayback() {
    try {
      await audio.play();
      play.textContent = "Ⅱ";
      play.setAttribute("aria-label", "Pause");
      status.textContent = "Playing";
    } catch (error) {
      status.textContent = "Could not play this file. Check the MP3 filename and location.";
    }
  }

  tracks.forEach((track, index) => track.addEventListener("click", () => selectTrack(index, true)));
  play.addEventListener("click", () => audio.paused ? startPlayback() : audio.pause());
  document.getElementById("studioPrev").addEventListener("click", () => selectTrack(active - 1, true));
  document.getElementById("studioNext").addEventListener("click", () => selectTrack(active + 1, true));
  audio.addEventListener("play", () => { play.textContent = "Ⅱ"; play.setAttribute("aria-label", "Pause"); });
  audio.addEventListener("pause", () => { play.textContent = "▶"; play.setAttribute("aria-label", "Play"); });
  audio.addEventListener("loadedmetadata", () => duration.textContent = time(audio.duration));
  audio.addEventListener("timeupdate", () => {
    current.textContent = time(audio.currentTime);
    if (Number.isFinite(audio.duration) && audio.duration > 0) seek.value = (audio.currentTime / audio.duration) * 100;
  });
  seek.addEventListener("input", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) audio.currentTime = (Number(seek.value) / 100) * audio.duration;
  });
  audio.addEventListener("ended", () => selectTrack(active + 1, true));
  audio.addEventListener("error", () => { status.textContent = "Audio file not found. Confirm the exact filename and folder."; });
  selectTrack(0, false);
})();