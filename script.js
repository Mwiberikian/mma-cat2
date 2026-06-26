/* ============================================================
   Save Our Wildlife — script.js
   Toggle button: play video if not playing, hide if playing
   ============================================================ */

(function () {
  'use strict';

  const video      = document.getElementById('wildlifeVideo');
  const wrapper    = document.getElementById('videoWrapper');
  const btn        = document.getElementById('toggleBtn');
  const btnIcon    = btn.querySelector('.btn-icon');
  const btnLabel   = btn.querySelector('.btn-label');

  /**
   * Sync the button's visual label and ARIA state to the current
   * video / visibility state.
   *
   * States:
   *   • Video hidden  → "Play Video"   (▶)   aria-pressed="false"
   *   • Video visible & paused  → "Play Video" (▶)  aria-pressed="false"
   *   • Video visible & playing → "Hide Video" (■)  aria-pressed="true"
   */
  function syncButton() {
    const isHidden  = wrapper.classList.contains('is-hidden');
    const isPlaying = !video.paused && !video.ended;

    if (!isHidden && isPlaying) {
      // Currently visible and playing → button offers "Hide"
      btnIcon.textContent  = '■';
      btnLabel.textContent = 'Hide Video';
      btn.setAttribute('aria-pressed', 'true');
    } else {
      // Hidden OR paused → button offers "Play"
      btnIcon.textContent  = '▶';
      btnLabel.textContent = 'Play Video';
      btn.setAttribute('aria-pressed', 'false');
    }
  }

  /**
   * Button click handler:
   *   1. If video is hidden → show it and play.
   *   2. If video is visible and playing → pause and hide.
   *   3. If video is visible but paused → play (don't hide).
   */
  btn.addEventListener('click', function () {
    const isHidden  = wrapper.classList.contains('is-hidden');
    const isPlaying = !video.paused && !video.ended;

    if (isHidden) {
      // Show and play
      wrapper.classList.remove('is-hidden');
      video.play().catch(function (err) {
        // Autoplay may be blocked by the browser — video is still visible
        console.warn('Autoplay blocked:', err.message);
      });
    } else if (isPlaying) {
      // Pause and hide
      video.pause();
      wrapper.classList.add('is-hidden');
    } else {
      // Visible but paused → just play
      video.play().catch(function (err) {
        console.warn('Play blocked:', err.message);
      });
    }

    syncButton();
  });

  /* Keep the button in sync when the video reaches its natural end */
  video.addEventListener('ended',  syncButton);
  video.addEventListener('pause',  syncButton);
  video.addEventListener('play',   syncButton);

  /* Set initial label */
  syncButton();

})();
