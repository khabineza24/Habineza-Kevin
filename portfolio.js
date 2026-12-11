
/* ==========================================
   K VIBZ — PORTFOLIO PAGE SCRIPT
   Music player, project filters, photo lightbox
   and CV configuration.
========================================== */

(function () {
  'use strict';

  /* ==========================================
     1. MUSIC PLAYER
  ========================================== */

  (function () {
    var player = document.querySelector('.player');
    var tracks = Array.prototype.slice.call(
      document.querySelectorAll('.track')
    );

    if (!player || !tracks.length) return;

    var audio = new Audio();
    audio.preload = 'metadata';

    var titleEl = player.querySelector('.player-title');
    var metaEl = player.querySelector('.player-meta');
    var coverEl = document.getElementById('player-cover-image');

    var playBtn = player.querySelector('.pc-play');
    var prevBtn = player.querySelector('.pc-prev');
    var nextBtn = player.querySelector('.pc-next');

    var range = player.querySelector('.player-range');
    var curEl = player.querySelector('[data-cur]');
    var durEl = player.querySelector('[data-dur]');
    var status = player.querySelector('.player-status');

    if (
      !titleEl || !metaEl || !playBtn || !prevBtn ||
      !nextBtn || !range || !curEl || !durEl || !status
    ) return;

    var index = 0;

    /* Format audio time */

    function formatTime(seconds) {
      if (!isFinite(seconds)) return '0:00';

      var minutes = Math.floor(seconds / 60);
      var remaining = Math.floor(seconds % 60);

      return minutes + ':' +
        (remaining < 10 ? '0' : '') + remaining;
    }

    /* Update progress bar */

    function updateProgressFill() {
      var percentage = Number(range.value) / 10;

      range.style.setProperty(
        '--fill',
        percentage + '%'
      );
    }

    /* Update playing appearance */

    function updatePlayingUI(isPlaying) {
      player.classList.toggle('playing', isPlaying);

      playBtn.textContent = isPlaying ? '❚❚' : '▶';

      playBtn.setAttribute(
        'aria-label',
        isPlaying ? 'Pause' : 'Play'
      );

      tracks.forEach(function (track, i) {
        track.classList.toggle(
          'is-playing',
          isPlaying && i === index
        );
      });
    }

    /* Update individual track cover */

    function updateCover(track) {
      if (!coverEl) return;

      var cover = track.getAttribute('data-cover');

      if (!cover) {
        coverEl.removeAttribute('src');
        player.classList.remove('has-cover');
        return;
      }

      // Clear the previous image handlers.
      coverEl.onload = null;
      coverEl.onerror = null;

      player.classList.remove('has-cover');

      coverEl.onload = function () {
        player.classList.add('has-cover');
      };

      coverEl.onerror = function () {
        player.classList.remove('has-cover');

        status.textContent =
          'Cover image not found: ' + cover;
      };

      // Use the exact path supplied in HTML.
      coverEl.src = cover;

      // Handle cached images.
      if (coverEl.complete && coverEl.naturalWidth > 0) {
        player.classList.add('has-cover');
      }
    }

    /* Load selected track */

    function loadTrack(newIndex, autoplay) {
      index = (newIndex + tracks.length) % tracks.length;

      var track = tracks[index];

      var source = track.getAttribute('data-src');

      if (!source) {
        status.textContent =
          'This track has no audio file path.';
        return;
      }

      audio.pause();

      audio.src = source;
      audio.load();

      titleEl.textContent =
        track.getAttribute('data-title') ||
        'Track ' + (index + 1);

      metaEl.textContent =
        track.getAttribute('data-meta') || '';

      updateCover(track);

      tracks.forEach(function (item, i) {
        item.classList.toggle('active', i === index);
      });

      range.value = 0;

      updateProgressFill();

      curEl.textContent = '0:00';
      durEl.textContent = '0:00';

      if (!coverEl) status.textContent = '';

      updatePlayingUI(false);

      if (autoplay) {
        var playPromise = audio.play();

        if (playPromise && playPromise.catch) {
          playPromise.catch(function () {
            status.textContent =
              'Unable to play this track. Check its filename and location.';
          });
        }
      }
    }

    /* Audio events */

    audio.addEventListener('play', function () {
      updatePlayingUI(true);
      status.textContent = '';
    });

    audio.addEventListener('pause', function () {
      updatePlayingUI(false);
    });

    audio.addEventListener('loadedmetadata', function () {
      durEl.textContent = formatTime(audio.duration);
    });

    audio.addEventListener('timeupdate', function () {
      if (audio.duration && isFinite(audio.duration)) {
        range.value =
          (audio.currentTime / audio.duration) * 1000;

        updateProgressFill();
      }

      curEl.textContent = formatTime(audio.currentTime);
    });

    audio.addEventListener('ended', function () {
      loadTrack(index + 1, true);
    });

    audio.addEventListener('error', function () {
      updatePlayingUI(false);

      status.textContent =
        'Audio file not found: ' +
        tracks[index].getAttribute('data-src');
    });

    /* Play and pause */

    playBtn.addEventListener('click', function () {
      if (audio.paused) {
        var promise = audio.play();

        if (promise && promise.catch) {
          promise.catch(function () {
            status.textContent =
              'Unable to play audio. Check the MP3 file path.';
          });
        }
      } else {
        audio.pause();
      }
    });

    /* Previous track */

    prevBtn.addEventListener('click', function () {
      loadTrack(index - 1, true);
    });

    /* Next track */

    nextBtn.addEventListener('click', function () {
      loadTrack(index + 1, true);
    });

    /* Progress bar */

    range.addEventListener('input', function () {
      updateProgressFill();

      if (audio.duration && isFinite(audio.duration)) {
        audio.currentTime =
          (Number(range.value) / 1000) * audio.duration;
      }
    });

    /* Track selection */

    tracks.forEach(function (track, i) {
      track.addEventListener('click', function () {
        if (i === index) {
          if (audio.paused) {
            var promise = audio.play();

            if (promise && promise.catch) {
              promise.catch(function () {
                status.textContent =
                  'Unable to play audio. Check the MP3 file path.';
              });
            }
          } else {
            audio.pause();
          }
        } else {
          loadTrack(i, true);
        }
      });
    });

    /* Load first track */

    loadTrack(0, false);

  })();


  /* ==========================================
     2. PROJECT FILTER
  ========================================== */

  (function () {
    var buttons = document.querySelectorAll('.filter-btn');
    var cards = document.querySelectorAll('.work-card');

    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.getAttribute('data-filter');

        buttons.forEach(function (item) {
          var active = item === button;

          item.classList.toggle('active', active);

          item.setAttribute(
            'aria-pressed',
            active ? 'true' : 'false'
          );
        });

        cards.forEach(function (card) {
          var show =
            filter === 'all' ||
            card.getAttribute('data-category') === filter;

          card.classList.toggle('is-hidden', !show);

          if (show) {
            card.classList.add('visible');
          }
        });
      });
    });

  })();


  /* ==========================================
     3. PROJECT PHOTO LIGHTBOX
  ========================================== */

  (function () {
    var lightbox = null;

    function openLightbox(source, altText) {
      if (!lightbox) {
        lightbox = document.createElement('div');

        lightbox.className = 'pf-lightbox';

        lightbox.innerHTML =
          '<button type="button" aria-label="Close photo">✕</button>' +
          '<img alt="">';

        document.body.appendChild(lightbox);

        lightbox.addEventListener('click', function (event) {
          if (
            event.target === lightbox ||
            event.target.tagName === 'BUTTON'
          ) {
            lightbox.classList.remove('open');
          }
        });

        document.addEventListener('keydown', function (event) {
          if (event.key === 'Escape') {
            lightbox.classList.remove('open');
          }
        });
      }

      var image = lightbox.querySelector('img');

      image.src = source;
      image.alt = altText || '';

      lightbox.classList.add('open');
    }

    document.querySelectorAll('.work-image').forEach(function (frame) {
      frame.addEventListener('click', function () {
        var image = frame.querySelector('img');

        if (
          image &&
          image.style.display !== 'none' &&
          image.complete &&
          image.naturalWidth > 0
        ) {
          openLightbox(image.src, image.alt);
        }
      });
    });

  })();


  /* ==========================================
     4. CV CONFIGURATION
  ========================================== */

  var cvLink = document.querySelector('.cv-card a[download]');

  if (
    cvLink &&
    window.KV_CONFIG &&
    window.KV_CONFIG.cv
  ) {
    cvLink.setAttribute('href', window.KV_CONFIG.cv);
  }

})();
